"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefensePhantomLockItem = exports.TowerDefensePhantomView = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
LguiUtil_1 = require("../../Util/LguiUtil");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
TowerDefenceController_1 = require("../TowerDefenceController");
TowerDefenceDefine_1 = require("../TowerDefenceDefine");
class TowerDefensePhantomView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.PZs = void 0;
        this.p9t = void 0;
        this.hca = void 0;
        this.BZs = void 0;
        this.I5t = () =>
        {
            this.CloseMe()
        };
        this.bZs = e =>
        {
            TowerDefenceController_1.TowerDefenseController.SetCurrentTowerDefensePhantomIdInUiTemp(e);
            this.qZs(!1);
            this.HQv();
            this.OZs()
        };
        this.NZs = () =>
        {
            var e = this.BZs.RoleCfgId;
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseSelfPhantomConfirm, e);
            this.CloseMe()
        };
        this.rth = () =>
        {
            var e = this.BZs.RoleCfgId;
            TowerDefenceController_1.TowerDefenseController.SetCurrentTowerDefensePhantomIdInUiTemp(TowerDefenceDefine_1.DEFAULT_ID), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseSelfPhantomConfirm, e);
            this.CloseMe()
        };
        this.lca = () =>
        {
            this.CloseMe()
        };
        this.tsh = () =>
        {
            this.qZs(!1);
            this.OZs()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIText], [4, UE.UISprite], [5, UE.UIText], [6, UE.UIVerticalLayout], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIText], [15, UE.UIText]];
        this.BtnBindInfo = [[0;
this.I5t]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefenseOnClickOnePhantom; this.bZs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DissolvePrewar; this.lca), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefensePhantomChanged; this.tsh)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefenseOnClickOnePhantom; this.bZs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DissolvePrewar; this.lca), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefensePhantomChanged; this.tsh)
    }
    async B1h()
    {
        var e = new TowerDefensePhantomLockItem;
        await e.CreateByActorAsync(this.GetItem(9).GetOwner());
        e.SetText("PrefabTextItem_4211465716_Text");
        this.hca = e
    }
    async b1h()
    {
        this.PZs = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(), TowerDefenceController_1.TowerDefenseController.BuildPhantomIconItem, !0), await this.qZs(!0)
    }
    async OnBeforeStartAsync()
    {
        this.BZs = this.OpenParam, TowerDefenceController_1.TowerDefenseController.ResetCurrentTowerDefensePhantomIdInUiTemp(), await Promise.all([this.B1h();
this.b1h()]);
        this.GetItem(8).SetUIActive(!0);
        this.GetVerticalLayout(6)?.RootUIComp.SetUIActive(!0);
        this.HQv();
        this.p9t = new ButtonItem_1.ButtonItem(this.GetItem(7));
        this.OZs(), TowerDefenceController_1.TowerDefenseController.SetPhantomViewOpened(!0)
    }
    OnBeforeDestroy()
    {
        this.BZs = void 0
    }
    async qZs(e)
    {
        var t = TowerDefenceController_1.TowerDefenseController.BuildPhantomIconScrollData();
        TowerDefenceController_1.TowerDefenseController.MarkPhantomIconScrollDataChosen(t, e; this.BZs.RoleCfgId), await this.PZs.RefreshByDataAsync(t)
    }
    HQv()
    {
        var e = TowerDefenceController_1.TowerDefenseController.BuildPhantomSkillLayoutData();
        t = 0 < e.length ? e[0] : void 0;
        e = 1 < e.length ? e[e.length - 1] : void 0;
        this.jQv(10, 11, 12, t);
        this.jQv(13, 14, 15, e)
    }
    jQv(e, t, i, s)
    {
        e = this.GetItem(e);
        s ? (e?.SetUIActive(!0); t = this.GetText(t), StringUtils_1.StringUtils.IsEmpty(s.SkillTextId) ? t?.SetUIActive(!1) : (t?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(t, s.SkillTextId)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(i), s.DescriptionTextId, ...s.DescriptionArgs ?? [])) : e?.SetUIActive(!1)
    }
    M3e(e)
    {
        e ? (this.p9t.SetUiActive(!1); this.p9t.SetLocalTextNew("TowerDefence_lock")) : TowerDefenceController_1.TowerDefenseController.CheckCurrentPhantomIsOccupiedInUi() ? TowerDefenceController_1.TowerDefenseController.CheckSelfPhantomCancelAble(this.BZs.RoleCfgId) ? (this.p9t.SetUiActive(!0); this.p9t.SetEnableClick(!0); this.p9t.SetLocalTextNew("Text_GoDownText_Text"); this.p9t.SetFunction(this.rth)) : (this.p9t.SetUiActive(!0); this.p9t.SetEnableClick(!1); this.p9t.SetLocalTextNew("PrefabTextItem_266690258_Text")) : (this.p9t.SetUiActive(!0); this.p9t.SetEnableClick(!0); this.p9t.SetFunction(this.NZs); this.p9t.SetLocalTextNew("TowerDefence_confirm"))
    }
    OZs()
    {
        var e;
        t = TowerDefenceController_1.TowerDefenseController.BuildPhantomOtherData();
        t && (e = t.IsLocked; this.p9t.SetUiActive(!e); this.M3e(e); this.hca.SetUiActive(e); this.SetSpriteByPath(t.TypeIconPath; this.GetSprite(4), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.TypeTextId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.NameTextId))
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        if (this.PZs)
        {
            var t = this.PZs.GetGrid(0);
            if (t) return [t, t]
        }
    }
}
exports.TowerDefensePhantomView = TowerDefensePhantomView;
class TowerDefensePhantomLockItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIButtonComponent]]
    }
    OnStart()
    {
        this.GetButton(2)?.RootUIComp?.SetUIActive(!1)
    }
    SetText(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e)
    }
}
exports.TowerDefensePhantomLockItem = TowerDefensePhantomLockItem;
//# sourceMappingURL=TowerDefencePhantomView.js.map
