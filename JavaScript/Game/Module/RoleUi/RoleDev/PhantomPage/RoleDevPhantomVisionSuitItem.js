"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevPhantomVisionSuitItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevPhantomVisionSuitDisplayItem_1 = require("./RoleDevPhantomVisionSuitDisplayItem");
class RoleDevPhantomVisionSuitItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.pnd = void 0, this.Pe = void 0, this.DLu = void 0, this.p5t = () => {
            this.Pe && (0 < this.Pe.DungeonId ? (this.zsd(this.Pe.DungeonId), ControllerHolder_1
                    .ControllerHolder.RoleDevController.LogRoleDevSubPageClick(this.Pe.RoleId, 3, 19)) :
                0 < this.Pe.FetterGroupId && (ControllerHolder_1.ControllerHolder.RoleDevController
                    .LogRoleDevSubPageClick(this.Pe.RoleId, 3, 18), this.Jsd(this.Pe.FetterGroupId, this
                        .Pe.RoleId)))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        this.k1d(), await this.Dvd()
    }
    k1d() {
        this.pnd = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), () =>
            new RoleDevPhantomVisionSuitDisplayItem_1.RoleDevPhantomVisionSuitDisplayItem)
    }
    async Dvd() {
        this.DLu = new ButtonItem_1.ButtonItem, await this.DLu.CreateThenShowByActorAsync(this.GetItem(3)
            .GetOwner())
    }
    Refresh(t) {
        this.Pe = t, this.DLu.SetFunction(this.p5t), this.DLu.SetLocalTextNew(this.Pe.ButtonName), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(0), t.Name), 1 === t.ItemType ? (this.GetSprite(4)
                .SetUIActive(!1), this.GetTexture(5)
                .SetUIActive(!0), this.SetTextureByPath(t.TypeIcon, this.GetTexture(5))) : 0 === t.ItemType && (
                this.GetSprite(4)
                .SetUIActive(!0), this.GetTexture(5)
                .SetUIActive(!1)), this.vad(t)
    }
    vad(t) {
        var e = [];
        t.MonsterDataList && e.push(...t.MonsterDataList.map(t => ({
            MonsterData: t
        }))), t.RewardDataList && e.push(...t.RewardDataList.map(t => ({
            RewardData: t
        }))), this.pnd && this.pnd.RefreshByData(e)
    }
    zsd(t) {
        var e;
        ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? ControllerHolder_1
            .ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection") : (e = ModelManager_1
                .ModelManager.AdventureGuideModel?.GetSilentAreaDetectData(t)) && ControllerHolder_1
            .ControllerHolder.AdventureGuideController.IsMarkUnlock(e.Conf.MarkId) && (ModelManager_1
                .ModelManager.AdventureGuideModel?.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder
                .AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, e
                    .Conf.LevelPlayList, t))
    }
    Jsd(t, e) {
        var i = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e);
        UiManager_1.UiManager.OpenView("PhantomBattleFettersView", [t, e, i])
    }
}
exports.RoleDevPhantomVisionSuitItem = RoleDevPhantomVisionSuitItem;
//# sourceMappingURL=RoleDevPhantomVisionSuitItem.js.map
