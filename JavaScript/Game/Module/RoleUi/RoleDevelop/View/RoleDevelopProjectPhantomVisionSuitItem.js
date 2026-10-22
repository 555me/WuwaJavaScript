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
        this.vry = void 0;
        this.Bqe = () => new RoleDevelopProjectPhantomVisionSuitListItem_1.RoleDevelopProjectPhantomVisionSuitListItem;
        this.p5t = () =>
        {
            this.Pe && (0 === this.Pe.ItemType ? ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashCollectTabView(this.Pe.MonsterDataList[0].MonsterId) : this.DVp(this.Pe.DungeonId), void 0 !== this.Pe.LogRoleId) && void 0 !== this.Pe.LogMainPage && void 0 !== this.Pe.LogSubPage && ControllerHolder_1.ControllerHolder.RoleController.LogRoleDevelopClick(this.Pe.LogRoleId; this.Pe.LogMainPage; this.Pe.LogSubPage)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UISprite], [5, UE.UITexture], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.s4e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.Bqe), await Promise.all([this.Oa1();
this.yry()])
    }
    async Oa1()
    {
        this.DLu = new ButtonItem_1.ButtonItem, await this.DLu.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
        this.DLu.SetFunction(this.p5t)
    }
    async yry()
    {
        this.vry = new RoleDevelopProjectPhantomVisionSuitListItem_1.RoleDevelopProjectPhantomVisionSuitListItem, await this.vry.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())
    }
    Refresh(t, e, i)
    {
        this.Pe = t;
        this.DLu.SetLocalTextNew(t.ButtonName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name);
        1 === t.ItemType ? (this.GetSprite(4).SetUIActive(!1); this.GetTexture(5).SetUIActive(!0); this.SetTextureByPath(t.TypeIcon; this.GetTexture(5)); this.w9p(t.DungeonId); this.L9p(t.DungeonId); this.GetItem(8).SetUIActive(!0); this.GetItem(9).SetUIActive(!1)) : 0 === t.ItemType && (this.GetSprite(4).SetUIActive(!0); this.GetTexture(5).SetUIActive(!1); this.GetText(6)?.SetUIActive(!1); this.GetItem(7).SetUIActive(!1); this.GetItem(8).SetUIActive(!1); this.GetItem(9).SetUIActive(!0); this.vry.Refresh(
        {
            MonsterData: t.MonsterDataList[0]
        }, !1, 0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.Name));
        var o = [];
        t.RewardDataList && o.push(...t.RewardDataList.map(t => (
        {
            RewardData: t
        })));
        this.s4e.RefreshByData(o)
    }
    DVp(t)
    {
        var e;
        ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection") : (e = ModelManager_1.ModelManager.AdventureGuideModel?.GetSilentAreaDetectData(t)) && !ModelManager_1.ModelManager.AdventureGuideModel.TryAdventureJumpBySilent(e) && (2 === (e.Conf.JumpType ?? 0) ? (ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, e.Conf.LevelPlayList, t), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TeleportMarkNotUnlock")) : ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(e.Conf.MarkId) && (ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, e.Conf.LevelPlayList, t)))
    }
    L9p(t)
    {
        t = (ModelManager_1.ModelManager.AdventureGuideModel?.GetSilentAreaDetectData(t))?.Conf?.Secondary;
        t = void 0 !== t && RoleDevelopUtil_1.RoleDevelopUtil.IsDungeonShowDouble(t);
        this.GetItem(7).SetUIActive(t)
    }
    w9p(e)
    {
        var i = this.GetText(6);
        e = ModelManager_1.ModelManager.AdventureGuideModel?.GetSilentAreaDetectData(e);
        if (!e || 63 !== e.Conf.Secondary && 64 !== e.Conf.Secondary) i?.SetUIActive(!1);
        else
        {
            var o = ModelManager_1.ModelManager.AdventureGuideModel;
            r = o.GetIsDetectionPreOpenByRecord(e);
            let t = [0, 0];
            (t = r ? (r = o.GetPreOpenDetectionConf(e.Conf.Id, 1, e.Conf.PreOpenId); o.GetNightMarePreOpenTarget(r.InstanceID)) : o.GetNightMareTarget(e.Conf?.MapId, e.Conf?.LevelPlayList?.[0]))[1] < 0 ? i?.SetUIActive(!1) : (i?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(i, "NightMareLeftTimes", t[0], t[1]))
        }
    }
}
exports.RoleDevelopProjectPhantomVisionSuitItem = RoleDevelopProjectPhantomVisionSuitItem;
//# sourceMappingURL=RoleDevelopProjectPhantomVisionSuitItem.js.map
