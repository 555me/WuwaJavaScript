"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchToyLevelUpActionData = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchActionBase_1 = require("./FloroRanchActionBase");
class FloroRanchToyLevelUpActionData extends FloroRanchActionBase_1.FloroRanchActionDataBase {
    constructor(t) {
        super(t), this.Fre = void 0, this.Fre = t.sfp
    }
    async OnExecute() {
        var t, e, a, o;
        this.IsIgnoreCasterAnim || await this.CasterEntity.GetUiItemComponent().PlayNormalAnim(), await this.WaitIfPause(), this.IsExit() || (a = (e = (t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(this.Fre.nfp)).CheckGetComponent(3)).Level, o = Number(MathUtils_1.MathUtils.LongToBigInt(this.Fre.ofp)), e.RefreshLevel(o), a < o && await t.CheckGetComponent(8).PlayToyLevelUpAnim())
    }
}
exports.FloroRanchToyLevelUpActionData = FloroRanchToyLevelUpActionData;
//# sourceMappingURL=FloroRanchToyLevelUpActionData.js.map