"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchEvolveUpdateActionData = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchDebugLogUtil_1 = require("../../FloroRanchDebugLogUtil"),
    FloroRanchActionBase_1 = require("./FloroRanchActionBase");
class FloroRanchEvolveUpdateActionData extends FloroRanchActionBase_1.FloroRanchActionDataBase {
    constructor(a) {
        super(a), this.yAu = void 0, this.yAu = a.mLu
    }
    async OnExecute() {
        var a, t, o, e;
        this.IsIgnoreCasterAnim || await this.CasterEntity.GetUiItemComponent()
            .PlayNormalAnim(), await this.WaitIfPause(), this.IsExit() || (o = (t = (a = ModelManager_1
                        .ModelManager.FloroRanchGamePlayModel.GetEntity(this.yAu.ggu))
                    .CheckGetComponent(1))
                .EvolveData.CurLevel, t.RefreshEvolveData(this.yAu.dLu), (e = a.CheckGetComponent(9))
                .RefreshEvolveItem(), FloroRanchDebugLogUtil_1.FloroRanchDebugLogUtil.LogEvolveActionInfo(a, t),
                await e.PlayNormalAnim(), await this.WaitIfPause(), this.IsExit()) || this.yAu.dLu.TLs > o &&
            await e.PlayEvolveUpAnim()
    }
}
exports.FloroRanchEvolveUpdateActionData = FloroRanchEvolveUpdateActionData;
//# sourceMappingURL=FloroRanchEvolveUpdateActionData.js.map
