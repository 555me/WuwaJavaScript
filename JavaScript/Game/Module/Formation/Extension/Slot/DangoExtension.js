"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoLikeItem = exports.DangoExtensionPanel = exports.DangoExtension = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
RedDotController_1 = require("../../../../RedDot/RedDotController");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../Ui/UiManager");
UiModel_1 = require("../../../../Ui/UiModel");
AbyssDangoCircleQulityItem_1 = require("../../../Dango/DangoAbyss/View/AbyssDangoCircleQulityItem");
DangoAbyssSelectDangoView_1 = require("../../../Dango/DangoAbyss/View/DangoAbyssSelectDangoView");
LguiUtil_1 = require("../../../Util/LguiUtil");
class DangoExtension
{
    constructor()
    {
        this.fqv = void 0;
        this.cC = 0;
        this.Cqv = void 0;
        this.VRc = void 0;
        this.S5g = 0;
        this.pqv = void 0;
        this.Cwc = e =>
        {
            var t;
            void 0 !== this.fqv && void 0 !== this.Cqv && (t = this.fqv.GetProvider().ResolveSafePlayerId(this.pqv), void 0 !== (e = e.get(t))) && -1 !== e.findIndex(e => e === this.S5g) && (this.Cqv.Refresh(this.cC; this.S5g, t); this.fqv.GetProvider().IsDangoInMatch()) && (this.VRc?.SetActive(!0); this.VRc?.Refresh(t))
        }
    }
    async OnAttach(e, t)
    {
        var i;
        e.GetProvider().IsCurrentDungeonDangoAbyss() && (this.fqv = e; this.cC = t; i = e.GetRoleItemOwner(), (e = e.GetLikeItemOwner()) ? (this.Cqv = new DangoExtensionPanel, await this.Cqv.CreateThenShowByActorAsync(i); this.Cqv.SetRelativeUiActive(!0); this.VRc = new DangoLikeItem, await this.VRc.CreateThenShowByActorAsync(e); this.VRc.SetActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshFormationDango; this.Cwc)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 110, `[DangoExtension.OnAttach] LikeItemOwner missing position=${t}, skip`))
    }
    OnDetach()
    {
        void 0 !== this.Cqv && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshFormationDango; this.Cwc); this.Cqv = void 0; this.VRc = void 0; this.fqv = void 0)
    }
    OnRefresh(e)
    {
        var t;
        void 0 !== this.Cqv && void 0 !== this.fqv && (this.S5g = e.ConfigId; this.pqv = 0 < e.PlayerId ? e.PlayerId : void 0; t = this.fqv.GetProvider().ResolveSafePlayerId(this.pqv); this.Cqv.Refresh(this.cC, e.ConfigId, t); this.fqv.GetProvider().IsDangoInMatch()) && (this.VRc?.SetActive(!0); this.VRc?.Refresh(t))
    }
    QueryGuideItem(e)
    {
        if (void 0 !== this.Cqv && e[0]?.includes("FirstDangoSlot")) return this.Cqv.GetGuideUiItemAndUiItemForShowEx(e)
    }
}
exports.DangoExtension = DangoExtension;
class DangoExtensionPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Lwc = void 0;
        this.nbc = (e, t) =>
        {
            this.Lwc?.OnLevelUp(e, t)
        };
        this.wSc = () =>
        {
            this.Lwc?.OnDangoInfoUpdate()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[26, UE.UIItem]]
    }
    LZs()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAbyssDangoLevelUp; this.nbc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAbyssRoleInfoUpdate; this.wSc)
    }
    DZs()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAbyssDangoLevelUp; this.nbc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAbyssRoleInfoUpdate; this.wSc)
    }
    async OnBeforeStartAsync()
    {
        var e = this.GetItem(26);
        this.Lwc = new DangoItem, await this.Lwc.CreateByResourceIdAsync("UiItem_TuanziRoleItem", e);
        this.Lwc.SetActive(!0)
    }
    OnStart()
    {
        this.LZs()
    }
    OnBeforeDestroy()
    {
        this.DZs()
    }
    SetRelativeUiActive(e)
    {
        this.GetItem(26).SetUIActive(e)
    }
    Refresh(e, t, i)
    {
        var s;
        void 0 === i ? ModelManager_1.ModelManager.DangoAbyssModel.RefreshOwnDataAfterChange(ModelManager_1.ModelManager.PlayerInfoModel.GetId()) : (ModelManager_1.ModelManager.DangoAbyssModel.RefreshOwnDataAfterChange(i), (s = new DangoItemData).Index = e; s.IfSelf = i === ModelManager_1.ModelManager.PlayerInfoModel.GetId(); e = ModelManager_1.ModelManager.DangoAbyssModel.GetRoleOwnerData(i, t); s.DangoId = e?.DangoId ?? 0; s.RoleConfigId = t; s.Level = e?.DangoLevel ?? 0; s.DangoEquipIds = e?.DangoEquipIds ?? []; this.Lwc.Refresh(s))
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        return 0 !== e.length && (e = this.Lwc?.GetRootItem()) ? [e, e] : void 0
    }
}
exports.DangoExtensionPanel = DangoExtensionPanel;
class DangoItemData
{
    constructor()
    {
        this.RoleConfigId = 0;
        this.DangoId = 0;
        this.Level = 0;
        this.IfSelf = !0;
        this.Index = 0;
        this.DangoEquipIds = []
    }
}
class DangoItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0;
        this.hUc = void 0;
        this.wCo = !1;
        this.wwc = () =>
        {
            if (this.$8i && this.$8i.IfSelf)
            {
                var s = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
                e = new DangoAbyssSelectDangoView_1.DangoSelectViewData;
                n = (e.Index = this.$8i.Index; e.RoleConfigId = this.$8i.RoleConfigId; e.GroupIndex = ModelManager_1.ModelManager.FormationModel.CurrentFormationId ?? 0, ModelManager_1.ModelManager.DangoAbyssModel.GetAllDangoList());
                if (e.CurrentSelectDangoId = n[0].GetId(), 0 !== this.$8i?.DangoId) e.CurrentSelectDangoId = this.$8i.DangoId;
                else
                {
                    var o = ModelManager_1.ModelManager.BattleTeamModel.GetAllSlots();
                    t = n.length;
                    a = o.length;
                    for (let i = 0; i < t; i++)
                    {
                        let t = !1;
                        for (let e = 0; e < a; e++)
                        {
                            var r = o[e].RoleConfigId;
                            if (r)
                                if (ModelManager_1.ModelManager.DangoAbyssModel.GetRoleOwnerData(s, r)?.DangoId === n[i].GetId())
                                {
                                    t = !0;
                                    break
                                }
                        }
                        if (!t)
                        {
                            e.CurrentSelectDangoId = n[i].GetId();
                            break
                        }
                    }
                }
                UiManager_1.UiManager.OpenView("DangoAbyssSelectDangoView", e, (e, t) =>
                {
                    UiModel_1.UiModel.NormalStack.Peek()?.AddChildViewById(t)
                })
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UITexture], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem]];
        this.BtnBindInfo = [[2;
this.wwc]]
    }
    async OnBeforeStartAsync()
    {
        this.hUc = new AbyssDangoCircleQulityItem_1.AbyssDangoCircleQualityItem, await this.hUc.CreateByActorAsync(this.GetItem(0).GetOwner())
    }
    OnStart()
    {}
    OnBeforeDestroy()
    {
        this.Yk1()
    }
    Yk1()
    {
        this.wCo && (RedDotController_1.RedDotController.UnBindGivenUi("RedDotDangoFormation"; this.GetItem(6)); this.wCo = !1)
    }
    OnDangoInfoUpdate()
    {
        var e;
        this.$8i && (e = ModelManager_1.ModelManager.DangoAbyssModel.GetDangoAbyssRoleData(this.$8i.DangoId)) && (e = e.GetEquipItemConfigIdList(); this.$8i.DangoEquipIds = e; this.BGt(this.$8i))
    }
    OnLevelUp(e, t)
    {
        this.$8i && e === this.$8i.DangoId && (this.$8i.Level = t; this.pmt(this.$8i))
    }
    Refresh(e)
    {
        (this.$8i = e) && (this.Rwc(e); this.Awc(e); this.BGt(e); this.Pwc(e); this.pmt(e); this.Yk1(), e.IfSelf ? (RedDotController_1.RedDotController.BindRedDot("RedDotDangoFormation"; this.GetItem(6)); this.wCo = !0) : this.GetItem(6).SetUIActive(!1))
    }
    Pwc(e)
    {
        0 === e.DangoId ? this.GetItem(1).SetUIActive(!1) : this.GetItem(1).SetUIActive(!0)
    }
    Awc(e)
    {
        0 === e.DangoId ? this.GetTexture(3) : (e = ModelManager_1.ModelManager.DangoAbyssModel.GetDangoAbyssRoleData(e.DangoId).GetFormationIcon(); this.SetTextureByPath(e; this.GetTexture(3)))
    }
    BGt(e)
    {
        var t = new AbyssDangoCircleQulityItem_1.DangoCircleQualityData;
        i = e.DangoEquipIds;
        s = i.length;
        n = new Map;
        for (let e = 0; e < s; e++) n.set(e, i[e]);
        t.PluginIdMap = n;
        this.hUc.RefreshData(t);
        this.hUc.SetActive(!0)
    }
    pmt(e)
    {
        0 !== e.DangoId && (e = e.Level, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "AbyssDango_LV", e?.toString()))
    }
    Rwc(e)
    {
        e = 0 === e.DangoId;
        this.GetItem(5).SetUIActive(e)
    }
}
class DangoLikeItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.eTt = () =>
        {}
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIText], [0, UE.UIButtonComponent], [2, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.eTt]]
    }
    Refresh(e)
    {
        var t = ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamInfo();
        let i = 0;
        if (t)
            for (const s of t.TRs)
                if (s.W5n === e)
                {
                    i = s.yPc;
                    break
                } this.GetText(1).SetText(i.toString())
    }
}
exports.DangoLikeItem = DangoLikeItem;
//# sourceMappingURL=DangoExtension.js.map
