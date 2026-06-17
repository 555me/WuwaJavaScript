"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ConfigStatementLibSync = void 0;
const UE = require("ue");
class ConfigStatementLibSync {
    static CreateStatement(t, e) {
        return ConfigStatementLibSync.BEm ? UE.KuroPrepareStatementLib.GetOrCreateStatement(t, e) : UE
            .KuroPrepareStatementLib.CreateStatement(t, e)
    }
    static CloseAllConnection() {
        UE.KuroPrepareStatementLib.CloseAllConnection()
    }
}(exports.ConfigStatementLibSync = ConfigStatementLibSync)
.BEm = !0;
//# sourceMappingURL=ConfigStatementLibSync.js.map
