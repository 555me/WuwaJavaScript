"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.serverStorageEntryRegistry = exports.SERVER_STORAGE_SAVE_DELAY = void 0;
const ServerStorageBoolean_1 = require("./Container/ServerStorageBoolean"),
    ServerStorageLong_1 = require("./Container/ServerStorageLong"),
    ServerStorageMap_1 = require("./Container/ServerStorageMap"),
    ServerStorageMapMap_1 = require("./Container/ServerStorageMapMap"),
    ServerStorageNumber_1 = require("./Container/ServerStorageNumber"),
    ServerStorageSet_1 = require("./Container/ServerStorageSet"),
    ServerStorageString_1 = require("./Container/ServerStorageString");
exports.SERVER_STORAGE_SAVE_DELAY = 3e3, exports.serverStorageEntryRegistry = {
    [0]: ServerStorageBoolean_1.ServerStorageBoolean,
    1: ServerStorageMapMap_1.ServerStorageMapMap,
    2: ServerStorageSet_1.ServerStorageSet,
    3: ServerStorageNumber_1.ServerStorageNumber,
    4: ServerStorageBoolean_1.ServerStorageBoolean,
    5: ServerStorageBoolean_1.ServerStorageBoolean,
    6: ServerStorageSet_1.ServerStorageSet,
    7: ServerStorageSet_1.ServerStorageSet,
    8: ServerStorageSet_1.ServerStorageSet,
    9: ServerStorageLong_1.ServerStorageLong,
    10: ServerStorageLong_1.ServerStorageLong,
    11: ServerStorageSet_1.ServerStorageSet,
    12: ServerStorageSet_1.ServerStorageSet,
    13: ServerStorageBoolean_1.ServerStorageBoolean,
    14: ServerStorageNumber_1.ServerStorageNumber,
    15: ServerStorageNumber_1.ServerStorageNumber,
    16: ServerStorageNumber_1.ServerStorageNumber,
    17: ServerStorageNumber_1.ServerStorageNumber,
    18: ServerStorageString_1.ServerStorageString,
    19: ServerStorageSet_1.ServerStorageSet,
    20: ServerStorageNumber_1.ServerStorageNumber,
    21: ServerStorageBoolean_1.ServerStorageBoolean,
    22: ServerStorageBoolean_1.ServerStorageBoolean,
    23: ServerStorageBoolean_1.ServerStorageBoolean,
    24: ServerStorageSet_1.ServerStorageSet,
    25: ServerStorageSet_1.ServerStorageSet,
    26: ServerStorageBoolean_1.ServerStorageBoolean,
    27: ServerStorageMap_1.ServerStorageMap,
    28: ServerStorageSet_1.ServerStorageSet,
    29: ServerStorageSet_1.ServerStorageSet,
    30: ServerStorageBoolean_1.ServerStorageBoolean,
    31: ServerStorageSet_1.ServerStorageSet,
    32: ServerStorageSet_1.ServerStorageSet,
    33: ServerStorageSet_1.ServerStorageSet,
    34: ServerStorageSet_1.ServerStorageSet
};
//# sourceMappingURL=ServerStorageDefine.js.map