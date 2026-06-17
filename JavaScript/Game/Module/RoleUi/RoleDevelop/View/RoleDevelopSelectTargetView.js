"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevelopSelectTargetView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
FilterSortEntrance_1 = require("../../../Common/FilterSort/FilterSortEntrance");
PhantomDataBase_1 = require("../../../Phantom/PhantomBattle/Data/PhantomDataBase");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
RoleInstance_1 = require("../../View/ViewData/RoleInstance");
RoleDevelopUtil_1 = require("../RoleDevelopUtil");
RoleDevelopGridItem_1 = require("./RoleDevelopGridItem");
RoleDevelopHotRoleGridItem_1 = require("./RoleDevelopHotRoleGridItem");
RoleDevelopSelectTargetHintItem_1 = require("./RoleDevelopSelectTargetHintItem");
RoleDevelopTagItem_1 = require("./RoleDevelopTagItem");
class RoleDevelopSelectTargetView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.OpenParam = void 0;
        this.lqe = void 0;
        this.nOp = void 0;
        this.tFe = void 0;
        this.adi = void 0;
        this.hOp = void 0;
        this.m0o = [];
        this.uOp = [];
        this.sOp = void 0;
        this.aOp = !1;
        this.i9p = void 0;
        this.r9p = void 0;
        this.o9p = void 0;
        this.n9p = void 0;
        this.ZAt = void 0;
        this.o8a = void 0;
        this.TOp = (e, t, i) =>
        {

            var o = e;
            this.m0o = o;
            const s = new Map;
            for (let e = 0; e < o.length; e++) s.set(o[e].GetRoleId(), e);
            const r = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
            this.uOp.sort((e, t) =>
            {

                e = e.GetId();
                t = t.GetId();
                if (0 < r)
                {

                    if (e === r) return -1;
                    if (t === r) return 1
                }
                return (s.get(e) ?? Number.MAX_SAFE_INTEGER) - (s.get(t) ?? Number.MAX_SAFE_INTEGER)
            });
            this.GetScrollViewWithScrollbar(14).SetScrollProgress(0);
            this.tFe.RefreshByData(this.uOp; this.ROp, !0)
        };
        this.sOt = () =>
        {

            var e = this.sOp.GetId();
            e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId === e ? 0 : e;
            ControllerHolder_1.ControllerHolder.RoleController.RequestUpdateDevelopTarget(e; this.OpenParam?.Source ?? 1), 0 !== e && this.CloseMe()
        };
        this.dV1 = () =>
        {

            this.CloseMe()
        };
        this.gOp = () =>
        {

            var e = new RoleDevelopHotRoleGridItem_1.RoleDevelopHotRoleGridItem;
            return e.BindOnExtendToggleStateChanged(this.fOp), e.BindOnCanExecuteChange(this.COp), e
        };
        this.pOp = () =>
        {

            var e = new RoleDevelopGridItem_1.RoleDevelopGridItem;
            return e.BindOnExtendToggleStateChanged(this.vOp), e.BindOnCanExecuteChange(this.yOp), e
        };
        this.n8a = () =>
        {

            return new RoleDevelopSelectTargetHintItem_1.RoleDevelopSelectTargetHintItem
        };
        this.ROp = () =>
        {

            void 0 === this.sOp && (this.sOp = this.uOp[0]);
            var e = this.sOp.GetId();
            this.gYp(e) && (this.tFe.SelectGridProxyByKey(e); this.e9p(this.sOp))
        };
        this.LOp = () =>
        {

            var e = this.sOp.GetId();
            this.gYp(e) || (this.nOp.SelectGridProxyByKey(e); this.t9p(this.sOp))
        };
        this.fOp = e =>
        {

            this.t9p(e.Data);
            this.PlayOrReplaySequence("Switch")
        };
        this.COp = (e, t, i) => !this.aOp || e.GetId() !== this.sOp?.GetId();
        this.vOp = e =>
        {

            this.e9p(e.Data);
            this.PlayOrReplaySequence("Switch")
        };
        this.yOp = (e, t, i) => !!this.aOp || e.GetId() !== this.sOp?.GetId();
        this.S9d = () =>
        {

            this.nOp.RefreshWithoutDataSync();
            this.tFe.RefreshWithoutDataSync();
            this.t5t()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIGridLayout], [2, UE.UIItem], [3, UE.UIGridLayout], [4, UE.UIItem], [5, UE.UITexture], [6, UE.UITexture], [7, UE.UITexture], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIVerticalLayout], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIScrollViewWithScrollbarComponent]]
    }
    async OnBeforeStartAsync()
    {

        this.Fq();
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetHelpBtnActive(!1);
        this.lqe.SetCloseCallBack(this.dV1);
        this.nOp = new GenericLayout_1.GenericLayout(this.GetGridLayout(1); this.gOp);
        this.tFe = new GenericLayout_1.GenericLayout(this.GetGridLayout(3); this.pOp);
        this.hOp = new RoleDevelopTagItem_1.RoleDevelopTagItem, await this.hOp.CreateByActorAsync(this.GetItem(9).GetOwner());
        this.ZAt = new ButtonItem_1.ButtonItem, await this.ZAt.CreateThenShowByActorAsync(this.GetItem(13).GetOwner());
        this.ZAt.SetFunction(this.sOt);
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(4); this.TOp);
        this.o8a = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(11); this.n8a)
    }
    OnStart()
    {

        this.i9p = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig().WeaponQualityThreshold;
        this.r9p = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig().PhantomNumThreshold;
        this.o9p = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig().PhantomQualityThreshold;
        this.n9p = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig().PhantomLevelThreshold;
        this.kOp();
        this.qOp(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.S9d)
    }
    OnBeforeDestroy()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.S9d)
    }
    Fq()
    {

        this.uOp = ModelManager_1.ModelManager.RoleDevelopModel.GetNormalRoleDevelopData();
        var e = ModelManager_1.ModelManager.RoleDevelopModel.GetAllHotRoleDevelopData();
        const t = this.OpenParam?.RoleId;
        t && (this.sOp = this.uOp.find(e => e.GetId() === t) ?? e.find(e => e.GetId() === t))
    }
    kOp()
    {

        var e = this.uOp;
        if (this.m0o.length <= 0)
        {

            for (const i of e)
            {

                var t = i.GetId();
                let e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(t);
                e = e || new RoleInstance_1.RoleInstance(t);
                this.m0o.push(e)
            }
            this.adi.UpdateData(47; this.m0o)
        }
        else this.tFe.RefreshByData(this.uOp; this.ROp, !0)
    }
    qOp()
    {

        var e = ModelManager_1.ModelManager.RoleDevelopModel.GetAllHotRoleDevelopData(!0);
        e.length <= 0 ? this.nOp.SetActive(!1) : (this.nOp.SetActive(!0); this.nOp.RefreshByData(e; this.LOp, !0))
    }
    t5t()
    {

        var e = this.sOp.GetDevelopRoleData();
        t = (this.SetTextureShowUntilLoaded(e.GetRoleIllustrationPath(); this.GetTexture(5)); this.GetText(8).SetText(e.GetName()); this.sOp.GetHotRoleTag());
        t = (this.hOp.RefreshByData(t); e.GetElementId());
        e = ConfigManager_1.ConfigManager.CommonConfig.GetElementConfig(t);
        i = this.GetTexture(7);
        o = this.GetTexture(6);
        s = this.GetText(10);
        t = (e ? (this.SetElementIcon(e.Icon2, i, t); this.SetElementIcon(e.Icon2, o, t); i.SetColor(UE.Color.FromHex(e.ElementColor)); i.SetUIActive(!0); o.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(s, e.Name); s.SetUIActive(!0)) : (i.SetUIActive(!1); o.SetUIActive(!1); s.SetUIActive(!1)); this.o8a.RefreshByData(this.s9p()); ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId === this.sOp.GetId() ? "RoleProject_CancelRoleButton" : "RoleProject_ConfirmRoleButton");
        this.ZAt.SetLocalTextNew(t)
    }
    s9p()
    {

        var e = this.sOp;
        if (!e) return [];
        var t = e.GetId();
        i = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(t);
        o = RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(t);
        s = e.GetProjectData();
        if (!i || o)
        {

            const r = [];
            return this.a9p(s, o, r), r
        }
        i = e.GetDevelopRoleData();
        const r = [];
        o = this.h9p(i, r);
        e = this.l9p(i, r);
        i = this._9p(t, r);
        t = this.u9p(t, s, r);
        return o && e && i && t ? [
        {

            IconKey: "T_RoleDevelopTag1",
            DescKey: "RoleProject_ChoseRole_FinishTips"
}] : (this.a9p(s, !1, r), r)
    }
    h9p(e, t)
    {

        return !(e.GetRoleLevel() < e.GetRoleTargetLevel() && (t.push(
        {

            IconKey: "T_RoleDevelopTag3",
            DescKey: "RoleProject_ChoseRole_RoleTips01"
        }), 1))
    }
    l9p(e, t)
    {

        var i = e.GetWeaponInstance();
        return !i || i.GetItemConfig().QualityId < this.i9p ? (t.push(
        {

            IconKey: "T_RoleDevelopTag2",
            DescKey: "RoleProject_ChoseRole_WeaponTips01"
        }), !1) : !(e.GetWeaponLevel() < e.GetWeaponTargetLevel() && (t.push(
        {

            IconKey: "T_RoleDevelopTag3",
            DescKey: "RoleProject_ChoseRole_WeaponTips02"
        }), 1))
    }
    _9p(e, t)
    {

        var i;
        e = ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(e).GetIncrIdList();
        o = 0 < this.r9p ? this.r9p : e.length;
        s = [];
        for (const h of e) 0 < h && (i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(h)) && s.push(i);
        if (s.length < o) return t.push(
        {

            IconKey: "T_RoleDevelopTag2",
            DescKey: "RoleProject_ChoseRole_PhantomTips01"
        }), !1;
        if (this.c9p(s) < 5) return t.push(
        {

            IconKey: "T_RoleDevelopTag2",
            DescKey: "RoleProject_ChoseRole_PhantomTips01"
        }), !1;
        for (const n of s)
            if (n.GetQuality() < this.o9p) return t.push(
            {

                IconKey: "T_RoleDevelopTag2",
                DescKey: "RoleProject_ChoseRole_PhantomTips02"
            }), !1;
        for (const a of s)
        {

            var r = 0 < this.n9p ? this.n9p : a.GetLevelLimit();
            if (a.GetPhantomLevel() < r) return t.push(
            {

                IconKey: "T_RoleDevelopTag2",
                DescKey: "RoleProject_ChoseRole_PhantomTips03"
            }), !1
        }
        for (const l of s)
            if (l.GetIfHaveUnIdentifySubProp() || l.GetIfHaveLockSubProp()) return t.push(
            {

                IconKey: "T_RoleDevelopTag2",
                DescKey: "RoleProject_ChoseRole_PhantomTips04"
            }), !1;
        return !0
    }
    c9p(e)
    {

        e = PhantomDataBase_1.PhantomDataBase.CalculateFetterByPhantomBattleData(e);
        if (!e) return 0;
        var t, i;
        o = ConfigManager_1.ConfigManager.PhantomBattleConfig;
        let s = 0;
        for ([t, i] of e)
        {

            var r = o.GetFetterGroupFetterDataById(t);
            if (r)
            {

                let e = 0;
                for (const h of r.keys()) h <= i && h > e && (e = h);
                s += e
            }
        }
        return s
    }
    u9p(e, t, i)
    {

        return !!t.IsSkillPlanFinished() || (i.push(
        {

            IconKey: "T_RoleDevelopTag3",
            DescKey: "RoleProject_ChoseRole_SkillTips01"
        }), !1)
    }
    a9p(e, t, i)
    {

        var e = [...e.GetRoleUpgradeNeedItems(), ...e.GetRoleBreachNeedItems(), ...e.GetWeaponUpgradeNeedItems(), ...e.GetWeaponBreachNeedItems(), ...e.GetSkillPlanNeedItems()];
        o = new Map;
        for (const a of e) o.set(a.ItemId, (o.get(a.ItemId) ?? 0) + a.Count);
        var s, r;
        h = [];
        for ([s, r] of o) h.push(
        {

            ItemId: s,
            Count: r
        });
        let n = h;
        if (t)
        {

            const l = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig().UnknownItemId;
            n = h.filter(e => e.ItemId !== l)
        }
        RoleDevelopUtil_1.RoleDevelopUtil.CheckIsAllNeedItemsEnough(n) ? i.push(
        {

            IconKey: "T_RoleDevelopTag1",
            DescKey: "RoleProject_ChoseRole_ItemTips02"
        }) : i.push(
        {

            IconKey: "T_RoleDevelopTag2",
            DescKey: "RoleProject_ChoseRole_ItemTips01"
        })
    }
    t9p(e)
    {

        this.tFe.DeselectCurrentGridProxy();
        this.nOp.DeselectCurrentGridProxy();
        this.nOp.SelectGridProxyByKey(e.GetId());
        this.sOp = e;
        this.aOp = !0;
        this.t5t()
    }
    e9p(e)
    {

        this.tFe.DeselectCurrentGridProxy();
        this.nOp.DeselectCurrentGridProxy();
        this.tFe.SelectGridProxyByKey(e.GetId());
        this.sOp = e;
        this.aOp = !1;
        this.t5t()
    }
    gYp(e)
    {

        return !RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(e)
    }
}
exports.RoleDevelopSelectTargetView = RoleDevelopSelectTargetView;
//# sourceMappingURL=RoleDevelopSelectTargetView.js.map
