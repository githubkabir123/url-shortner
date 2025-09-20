const map = new Map();

function setUUidWithUser(uuid,user){
    map.set(uuid,user )
}
function getUserWithUuid(uuid){
    return  map.get(uuid )
}

module.exports = {setUUidWithUser,getUserWithUuid}