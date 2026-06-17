"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchSelfDefineValueActionData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchDebugLogUtil_1 = require("../../FloroRanchDebugLogUtil"),
    FloroRanchActionBase_1 = require("./FloroRanchActionBase");
class FloroRanchSelfDefineValueActionData extends FloroRanchActionBase_1.FloroRanchActionDataBase {
    constructor(e) {
        super(e), this.Fre = void 0, this.Fre = e.bc0
    }
    async OnExecute() {
        var e, o, t, a, r = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(this.Fre.Slu);
        return r ? (e = r.CheckGetComponent(0), o = Number(MathUtils_1.MathUtils.LongToBigInt(this.Fre.Pc0)),
                t = Number(MathUtils_1.MathUtils.LongToBigInt(this.Fre.Ac0)), a = Number(MathUtils_1.MathUtils
                    .LongToBigInt(this.Fre.Uc0)), e.TagData.SetDynamicParams(o, t, a), FloroRanchDebugLogUtil_1
                .FloroRanchDebugLogUtil.LogSelfDefineValueActionInfo(r, o, t, a)) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("FloroRanchGamePlay", 78, "FloroRanchSelfDefineValueActionData OnExecute 实体不存在", [
                "UnitIncId", this.Fre.Slu
            ]), Promise.resolve()
    }
}
exports.FloroRanchSelfDefineValueActionData = FloroRanchSelfDefineValueActionData;
//# sourceMappingURL=FloroRanchSelfDefineValueActionData.js.map
