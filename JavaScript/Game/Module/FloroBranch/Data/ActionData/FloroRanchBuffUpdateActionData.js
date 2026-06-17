"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchBuffUpdateActionData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchDebugLogUtil_1 = require("../../FloroRanchDebugLogUtil"),
    FloroRanchActionBase_1 = require("./FloroRanchActionBase");
class FloroRanchBuffUpdateActionData extends FloroRanchActionBase_1.FloroRanchActionDataBase {
    constructor(o) {
        super(o), this.dDo = void 0, this.dDo = o.PSu
    }
    async OnExecute() {
        if (this.IsIgnoreCasterAnim || await this.CasterEntity.GetUiItemComponent()
            .PlayNormalAnim(), await this.WaitIfPause(), !this.IsExit())
            for (const a of this.dDo.llu) {
                var o, e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(a.wSu);
                e ? (o = e.CheckGetComponent(0))
                    .IsValid ? (o.UpdateBuff(a), e.CheckGetComponent(9)
                        .RefreshRemainTimeItem(), FloroRanchDebugLogUtil_1.FloroRanchDebugLogUtil
                        .LogBuffActionInfo(this.CasterEntity, e, a)) : Log_1.Log.CheckError() && Log_1.Log
                    .Error("FloroRanchGamePlay", 58, "FloroRanchBuffUpdateActionData OnExecute 实体数据无效", [
                        "entity", e.Info()
                    ]) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
                        "FloroRanchBuffUpdateActionData OnExecute 实体不存在", ["entity", a.wSu], ["BuffType", a.h5n]
                        )
            }
    }
}
exports.FloroRanchBuffUpdateActionData = FloroRanchBuffUpdateActionData;
//# sourceMappingURL=FloroRanchBuffUpdateActionData.js.map
