// Display-only projection: canonical API data, identifiers and user text stay untouched.
const GAME_CONTENT_INDEX = new Map(GAME_CONTENT_ROWS.map(([source,en,es,pt])=>[source,{pt,en,es}]));
const gameContentContexts = new WeakMap();
const gameUiTextIndex = new Map(Object.entries(GAME_MESSAGES.pt).map(([key,text])=>[text,key]));
const gameContentPatterns=GAME_CONTENT_PATTERNS.map(([pattern,en,es,mode])=>({pattern:new RegExp(pattern),en,es,mode}));
function gameServerText(value,depth=0){
  if(typeof value!=="string")return value;
  const translation=GAME_CONTENT_INDEX.get(value);
  if(translation)return translation[getGameLanguage()];
  if(gameUiTextIndex.has(value))return gameT(gameUiTextIndex.get(value));
  if(getGameLanguage()==="pt"||depth>4)return value;
  for(const entry of gameContentPatterns){const match=value.match(entry.pattern);if(match)return entry[getGameLanguage()].replace(/\{(\d+)\}/g,(_,n)=>entry.mode==="opaque"?match[Number(n)+1]:gameServerText(match[Number(n)+1],depth+1));}
  return value;
}
function gameContentIdentity(object){
  if(!object||typeof object!=="object")return false;
  return [object.code,object.itemCode,object.itemType,object.itemDefinitionCode,object.missionId,object.id].some(code=>typeof code==="string"&&GAME_CONTENT_CODES.has(code))
    || Boolean(object.equipmentTemplateName||(object.tier!=null&&object.slot))
    || Boolean(object.kind&&object.species&&object.code);
}
function gameContentField(object,field){
  if(!object||typeof object!=="object")return "";
  const value=object[field];
  const context=gameContentContexts.get(object)||"";
  if(object.username||object.tag||object.leaderId||object.senderUsername||object.senderId||object.recipientId)return value;
  if(["name","itemName","chestName","missionName","equipmentName"].includes(field)){
    if(!gameContentIdentity(object)&&!/(?:achievements|tutorial|loot|merchant|shop|missions|equipment-collection|clan|expeditions)/.test(context))return value;
    if(field==="name"&&(object.digimonIds||object.captainId||object.captainDigimonId))return value;
    // Digimon names, including custom names in histories and partner lists, are proper names.
    if((object.digimonInfoId||object.status||object.ivHp!=null||(object.stage&&object.level!=null))&&!object.itemType&&!object.itemCode&&!object.missionId&&!object.code)return value;
  }else if(!["title","description","unlockHint","group","label","reason","technique","effect","summary","lockedReason"].includes(field))return value;
  if(!context&&!gameContentIdentity(object))return value;
  if(field==="summary"&&["BIRTH","EVOLUTION","REBIRTH"].includes(object.type))return value;
  if((field==="reason"||field==="lockedReason")&&value)return gameTranslateError(value);
  return gameServerText(value);
}
function gameRememberContentContext(value,path){
  if(!value||typeof value!=="object")return value;
  // Only server-owned catalog or gameplay responses. Player mail, profiles and clan descriptions are excluded.
  const allowed=/^\/(?:inventory(?:\/|$)|shop(?:\/|$)|loot(?:\/|$)|missions(?:\/|$)|areas(?:\/|$)|achievements(?:\/|$)|tutorial(?:\/|$)|digimon-skills(?:\/|$)|equipment(?:\/|$)|equipment-collection(?:\/|$)|evolution-lines(?:\/|$)|digitama-pools(?:\/|$)|traveling-merchant(?:\/|$)|tower(?:\/|$)|expeditions(?:\/|$)|clans?(?:\/|$)|players\/me\/(?:activities|tower|achievements)|arena(?:\/|$)|bosses(?:\/|$)|world-boss(?:\/|$)|digimon\/[^/]+\/(?:evolution-options|fragment-exchange|rebirth-preview))/.test(path);
  if(!allowed)return value;
  const visit=node=>{if(!node||typeof node!=="object")return;if(Array.isArray(node)){node.forEach(visit);return;}gameContentContexts.set(node,path);Object.values(node).forEach(visit);};visit(value);return value;
}
function gameMessageSource(error){return String(error?.rawMessage??error?.message??error??"");}
function gameTranslateError(source,status=400){
  const calendarErrors={CALENDAR_DISABLED:'calendar.error.disabled',CALENDAR_TODAY_ONLY:'calendar.error.today',CALENDAR_INVALID_CHOICE:'calendar.error.choice',CALENDAR_REWARD_UNAVAILABLE:'calendar.error.reward'};
  if(Object.hasOwn(calendarErrors,source))return gameT(calendarErrors[source]);
  if(source==="EMAIL_LINK_INVALID")return gameT("emailFlow.invalid");
  if(source==="EMAIL_VERIFICATION_REQUIRED")return gameT("emailFlow.blocked");
  const translated=gameServerText(source);
  if(translated!==source||getGameLanguage()==="pt"&&GAME_CONTENT_INDEX.has(source))return translated;
  const exact=Object.hasOwn(GAME_ERROR_MESSAGES,source)?GAME_ERROR_MESSAGES[source]:null;
  if(exact)return exact[getGameLanguage()];
  return gameT(status>=500?"errors.internal":status===403?"errors.forbidden":status===404?"errors.notFound":"errors.rejected");
}

function gameContentDetail(value){return gameServerText(value);}
function gameMailText(message,field){
  if(!message||message.messageType==="PLAYER"||!message.sourceType)return message?.[field]||"";
  if(!["AUCTION","SYSTEM","CLAN_INVITE"].includes(message.messageType))return message[field];
  return String(message[field]||"").split("\n").map(line=>gameServerText(line)).join("\n");
}
