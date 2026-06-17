"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchToyLevelUpActionData = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchDebugLogUtil_1 = require("../../FloroRanchDebugLogUtil"),
    FloroRanchActionBase_1 = require("./FloroRanchActionBase");
class FloroRanchToyLevelUpActionData extends FloroRanchActionBase_1.FloroRanchActionDataBase {
    constructor(e) {
        super(e), this.Fre = void 0, this.Fre = e.OCp
    }
    async OnExecute() {
        var e, o, t, a;
        this.IsIgnoreCasterAnim || await this.CasterEntity.GetUiItemComponent()
            .PlayNormalAnim(), await this.WaitIfPause(), this.IsExit() || (t = (o = (e = ModelManager_1
                        .ModelManager.FloroRanchGamePlayModel.GetEntity(this.Fre.GCp))
                    .CheckGetComponent(3))
                .Level, a = Number(MathUtils_1.MathUtils.LongToBigInt(this.Fre.qCp)), o.RefreshLevel(a),
                FloroRanchDebugLogUtil_1.FloroRanchDebugLogUtil.LogToyLevelUpActionInfo(e, t, a), t < a &&
                await e.CheckGetComponent(8)
                .PlayToyLevelUpAnim())
    }
}
exports.FloroRanchToyLevelUpActionData = FloroRanchToyLevelUpActionData;
//# sourceMappingURL=FloroRanchToyLevelUpActionData.js.map
