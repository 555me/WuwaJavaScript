"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerSelectRoleItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    LocalStorage_1 = require("../../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class GuessJokerSelectRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.yq = 0, this.rMt = void 0, this.kqe = () => {
            this.rMt?.(this)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    get Level() {
        return 0 === this.yq && Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78,
            "GuessJokerSelectRoleItem获取LevelId为0"), this.yq
    }
    Refresh(e, t, r) {
        this.yq = e;
        var o = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelById(e)
            .AiRole,
            s = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(o),
            s = (this.SetRoleIcon(s.RoleHeadIconCircle, this.GetTexture(1), o), ModelManager_1.ModelManager
                .SpringManorModel.ActivityData);
        s && s.GetGuessJokerGameData(e) && this.RefreshRedDot()
    }
    RefreshRedDot() {
        var e, t, r, o = ModelManager_1.ModelManager.SpringManorModel.ActivityData;
        o && (o = o.GetGuessJokerGameData(this.yq)) && (e = o.Unlock, t = o.FirstPass, o = o.RewardGet, r =
            LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .GuessJokerUnlockLevelClicked) ?? new Set, r = e && !t && !r.has(this.yq) || t && !o, this
            .GetItem(2)
            .SetUIActive(r), this.GetSprite(4)
            .SetUIActive(t && o), this.GetSprite(3)
            .SetUIActive(!e))
    }
    BindClickCallBack(e) {
        this.rMt = e
    }
    OnSelected() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(1)
    }
    OnDeselected() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0)
    }
    GuideGetToggleItem() {
        return this.GetExtendToggle(0)
            ?.RootUIComp
    }
}
exports.GuessJokerSelectRoleItem = GuessJokerSelectRoleItem;
//# sourceMappingURL=GuessJokerSelectRoleItem.js.map
