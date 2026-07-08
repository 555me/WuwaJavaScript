"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleDevelopProjectPhantomVisionSuitItem = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
RoleDevelopUtil_1 = require("../RoleDevelopUtil");
RoleDevelopProjectPhantomVisionSuitListItem_1 = require("./RoleDevelopProjectPhantomVisionSuitListItem");
class RoleDevelopProjectPhantomVisionSuitItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.DLu = void 0;
        this.s4e = void 0;
        this.Bqe = () => new RoleDevelopProjectPhantomVisionSuitListItem_1.RoleDevelopProjectPhantomVisionSuitListItem;
        this.p5t = () =>
        {
            var e, t;
            this.Pe && (e = this.Pe.DungeonId; t = this.Pe.FetterGroupId, e ? this.wVp(e) : t && this.bVp(t; this.Pe.RoleId), void 0 !== this.Pe.LogRoleId) && void 0 !== this.Pe.LogMainPage && void 0 !== this.Pe.LogSubPage && ControllerHolder_1.ControllerHolder.RoleController.LogRoleDevelopClick(this.Pe.LogRoleId; this.Pe.LogMainPage; this.Pe.LogSubPage)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UISprite], [5, UE.UITexture], [6, UE.UIText], [7, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.s4e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.Bqe);
        this.DLu = new ButtonItem_1.ButtonItem, await this.DLu.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
        this.DLu.SetFunction(this.p5t)
    }
    Refresh(e, t, o)
    {
        this.Pe = e;
        this.DLu.SetLocalTextNew(e.ButtonName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Name);
        1 === e.ItemType ? (this.GetSprite(4).SetUIActive(!1); this.GetTexture(5).SetUIActive(!0); this.SetTextureByPath(e.TypeIcon; this.GetTexture(5)); this.E9p(e.DungeonId); this.M9p(e.DungeonId)) : 0 === e.ItemType && (this.GetSprite(4).SetUIActive(!0); this.GetTexture(5).SetUIActive(!1); this.GetText(6)?.SetUIActive(!1); this.GetItem(7).SetUIActive(!1));
        var i = [];
        e.MonsterDataList && i.push(...e.MonsterDataList.map(e => (
        {
            MonsterData: e
        }))), e.RewardDataList && i.push(...e.RewardDataList.map(e => (
        {
            RewardData: e
        })));
        this.s4e.RefreshByData(i)
    }
    wVp(e)
    {
        var t;
        ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection") : (t = ModelManager_1.ModelManager.AdventureGuideModel?.GetSilentAreaDetectData(e)) && !ModelManager_1.ModelManager.AdventureGuideModel.TryAdventureJumpBySilent(t) && (2 === (t.Conf.JumpType ?? 0) ? (ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, t.Conf.LevelPlayList, e), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TeleportMarkNotUnlock")) : ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(t.Conf.MarkId) && (ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, t.Conf.LevelPlayList, e)))
    }
    bVp(e, t)
    {
        var o = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(t);
        UiManager_1.UiManager.OpenView("PhantomBattleFettersView", [e, t, o])
    }
    M9p(e)
    {
        e = (ModelManager_1.ModelManager.AdventureGuideModel?.GetSilentAreaDetectData(e))?.Conf?.Secondary;
        e = void 0 !== e && RoleDevelopUtil_1.RoleDevelopUtil.IsDungeonShowDouble(e);
        this.GetItem(7).SetUIActive(e)
    }
    E9p(t)
    {
        var o = this.GetText(6);
        t = ModelManager_1.ModelManager.AdventureGuideModel?.GetSilentAreaDetectData(t);
        if (!t || 63 !== t.Conf.Secondary && 64 !== t.Conf.Secondary) o?.SetUIActive(!1);
        else
        {
            var i = ModelManager_1.ModelManager.AdventureGuideModel;
            r = i.GetIsDetectionPreOpenByRecord(t);
            let e = [0, 0];
            (e = r ? (r = i.GetPreOpenDetectionConf(t.Conf.Id, 1, t.Conf.PreOpenId); i.GetNightMarePreOpenTarget(r.InstanceID)) : i.GetNightMareTarget(t.Conf?.MapId, t.Conf?.LevelPlayList?.[0]))[1] < 0 ? o?.SetUIActive(!1) : (o?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(o, "NightMareLeftTimes", e[0], e[1]))
        }
    }
}
exports.RoleDevelopProjectPhantomVisionSuitItem = RoleDevelopProjectPhantomVisionSuitItem;
//# sourceMappingURL=RoleDevelopProjectPhantomVisionSuitItem.js.map
