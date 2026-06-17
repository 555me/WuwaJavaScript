"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopSelectTargetView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    FilterSortEntrance_1 = require("../../../Common/FilterSort/FilterSortEntrance"),
    PhantomDataBase_1 = require("../../../Phantom/PhantomBattle/Data/PhantomDataBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleInstance_1 = require("../../View/ViewData/RoleInstance"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopGridItem_1 = require("./RoleDevelopGridItem"),
    RoleDevelopHotRoleGridItem_1 = require("./RoleDevelopHotRoleGridItem"),
    RoleDevelopSelectTargetHintItem_1 = require("./RoleDevelopSelectTargetHintItem"),
    RoleDevelopTagItem_1 = require("./RoleDevelopTagItem");
class RoleDevelopSelectTargetView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.lqe = void 0, this.JVp = void 0, this.tFe = void 0,
            this.adi = void 0, this.t5p = void 0, this.m0o = [], this.o5p = [], this.ZVp = void 0, this.e5p = !
            1, this.ht0 = void 0, this.lt0 = void 0, this._t0 = void 0, this.ut0 = void 0, this.ZAt = void 0,
            this.o8a = void 0, this.p5p = (e, t, i) => {
                var o = e;
                this.m0o = o;
                const s = new Map;
                for (let e = 0; e < o.length; e++) s.set(o[e].GetRoleId(), e);
                const r = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
                this.o5p.sort((e, t) => {
                    e = e.GetId(), t = t.GetId();
                    if (0 < r) {
                        if (e === r) return -1;
                        if (t === r) return 1
                    }
                    return (s.get(e) ?? Number.MAX_SAFE_INTEGER) - (s.get(t) ?? Number.MAX_SAFE_INTEGER)
                }), this.tFe.RefreshByData(this.o5p, this.v5p, !0)
            }, this.sOt = () => {
                var e = this.ZVp.GetId(),
                    e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId === e ? 0 : e;
                ControllerHolder_1.ControllerHolder.RoleController.RequestUpdateDevelopTarget(e, this.OpenParam
                    ?.Source ?? 1), 0 !== e && this.CloseMe()
            }, this.dV1 = () => {
                this.CloseMe()
            }, this.h5p = () => {
                var e = new RoleDevelopHotRoleGridItem_1.RoleDevelopHotRoleGridItem;
                return e.BindOnExtendToggleStateChanged(this.l5p), e.BindOnCanExecuteChange(this._5p), e
            }, this.u5p = () => {
                var e = new RoleDevelopGridItem_1.RoleDevelopGridItem;
                return e.BindOnExtendToggleStateChanged(this.c5p), e.BindOnCanExecuteChange(this.d5p), e
            }, this.n8a = () => {
                return new RoleDevelopSelectTargetHintItem_1.RoleDevelopSelectTargetHintItem
            }, this.v5p = () => {
                void 0 === this.ZVp && (this.ZVp = this.o5p[0]);
                var e = this.ZVp.GetId();
                this.Vl0(e) && (this.tFe.SelectGridProxyByKey(e), this.st0(this.ZVp))
            }, this.y5p = () => {
                var e = this.ZVp.GetId();
                this.Vl0(e) || (this.JVp.SelectGridProxyByKey(e), this.at0(this.ZVp))
            }, this.l5p = e => {
                this.at0(e.Data), this.PlayOrReplaySequence("Switch")
            }, this._5p = (e, t, i) => !this.e5p || e.GetId() !== this.ZVp?.GetId(), this.c5p = e => {
                this.st0(e.Data), this.PlayOrReplaySequence("Switch")
            }, this.d5p = (e, t, i) => !!this.e5p || e.GetId() !== this.ZVp?.GetId(), this.S9d = () => {
                this.JVp.RefreshWithoutDataSync(), this.tFe.RefreshWithoutDataSync(), this.t5t()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIGridLayout],
            [2, UE.UIItem],
            [3, UE.UIGridLayout],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UITexture],
            [7, UE.UITexture],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIVerticalLayout],
            [12, UE.UIItem],
            [13, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.Fq(), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.lqe.SetHelpBtnActive(!1), this.lqe.SetCloseCallBack(this.dV1), this.JVp =
            new GenericLayout_1.GenericLayout(this.GetGridLayout(1), this.h5p), this.tFe = new GenericLayout_1
            .GenericLayout(this.GetGridLayout(3), this.u5p), this.t5p = new RoleDevelopTagItem_1
            .RoleDevelopTagItem, await this.t5p.CreateByActorAsync(this.GetItem(9)
                .GetOwner()), this.ZAt = new ButtonItem_1.ButtonItem, await this.ZAt.CreateThenShowByActorAsync(
                this.GetItem(13)
                .GetOwner()), this.ZAt.SetFunction(this.sOt), this.adi = new FilterSortEntrance_1
            .FilterSortEntrance(this.GetItem(4), this.p5p), this.o8a = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(11), this.n8a)
    }
    OnStart() {
        this.ht0 = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig()
            .WeaponQualityThreshold, this.lt0 = ConfigManager_1.ConfigManager.RoleDevConfig
            .GetRoleDevStaticConfig()
            .PhantomNumThreshold, this._t0 = ConfigManager_1.ConfigManager.RoleDevConfig
            .GetRoleDevStaticConfig()
            .PhantomQualityThreshold, this.ut0 = ConfigManager_1.ConfigManager.RoleDevConfig
            .GetRoleDevStaticConfig()
            .PhantomLevelThreshold, this.b5p(), this.P5p(), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.RoleDevTargetRoleIdChange, this.S9d)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevTargetRoleIdChange, this.S9d)
    }
    Fq() {
        this.o5p = ModelManager_1.ModelManager.RoleDevelopModel.GetNormalRoleDevelopData();
        var e = ModelManager_1.ModelManager.RoleDevelopModel.GetAllHotRoleDevelopData();
        const t = this.OpenParam?.RoleId;
        t && (this.ZVp = this.o5p.find(e => e.GetId() === t) ?? e.find(e => e.GetId() === t))
    }
    b5p() {
        var e = this.o5p;
        if (this.m0o.length <= 0) {
            for (const i of e) {
                var t = i.GetId();
                let e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(t);
                e = e || new RoleInstance_1.RoleInstance(t), this.m0o.push(e)
            }
            this.adi.UpdateData(47, this.m0o)
        } else this.tFe.RefreshByData(this.o5p, this.v5p, !0)
    }
    P5p() {
        var e = ModelManager_1.ModelManager.RoleDevelopModel.GetAllHotRoleDevelopData(!0);
        e.length <= 0 ? this.JVp.SetActive(!1) : (this.JVp.SetActive(!0), this.JVp.RefreshByData(e, this.y5p, !
            0))
    }
    t5t() {
        var e = this.ZVp.GetDevelopRoleData(),
            t = (this.SetTextureShowUntilLoaded(e.GetRoleIllustrationPath(), this.GetTexture(5)), this.GetText(
                    8)
                .SetText(e.GetName()), this.ZVp.GetHotRoleTag()),
            t = (this.t5p.RefreshByData(t), e.GetElementId()),
            e = ConfigManager_1.ConfigManager.CommonConfig.GetElementConfig(t),
            i = this.GetTexture(7),
            o = this.GetTexture(6),
            s = this.GetText(10),
            t = (e ? (this.SetElementIcon(e.Icon2, i, t), this.SetElementIcon(e.Icon2, o, t), i.SetColor(UE
                        .Color.FromHex(e.ElementColor)), i.SetUIActive(!0), o.SetUIActive(!0), LguiUtil_1
                    .LguiUtil.SetLocalTextNew(s, e.Name), s.SetUIActive(!0)) : (i.SetUIActive(!1), o
                    .SetUIActive(!1), s.SetUIActive(!1)), this.o8a.RefreshByData(this.ct0()), ModelManager_1
                .ModelManager.RoleDevelopModel.DevTargetRoleId === this.ZVp.GetId() ?
                "RoleProject_CancelRoleButton" : "RoleProject_ConfirmRoleButton");
        this.ZAt.SetLocalTextNew(t)
    }
    ct0() {
        var e = this.ZVp;
        if (!e) return [];
        var t = e.GetId(),
            i = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(t),
            o = RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(t),
            s = e.GetProjectData();
        if (!i || o) {
            const r = [];
            return this.dt0(s, o, r), r
        }
        i = e.GetDevelopRoleData();
        const r = [];
        o = this.mt0(i, r), e = this.gt0(i, r), i = this.ft0(t, r), t = this.Ct0(t, s, r);
        return o && e && i && t ? [{
            IconKey: "T_RoleDevelopTag1",
            DescKey: "RoleProject_ChoseRole_FinishTips"
        }] : (this.dt0(s, !1, r), r)
    }
    mt0(e, t) {
        return !(e.GetRoleLevel() < e.GetRoleTargetLevel() && (t.push({
            IconKey: "T_RoleDevelopTag3",
            DescKey: "RoleProject_ChoseRole_RoleTips01"
        }), 1))
    }
    gt0(e, t) {
        var i = e.GetWeaponInstance();
        return !i || i.GetItemConfig()
            .QualityId < this.ht0 ? (t.push({
                IconKey: "T_RoleDevelopTag2",
                DescKey: "RoleProject_ChoseRole_WeaponTips01"
            }), !1) : !(e.GetWeaponLevel() < e.GetWeaponTargetLevel() && (t.push({
                IconKey: "T_RoleDevelopTag3",
                DescKey: "RoleProject_ChoseRole_WeaponTips02"
            }), 1))
    }
    ft0(e, t) {
        var i, e = ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(e)
            .GetIncrIdList(),
            o = 0 < this.lt0 ? this.lt0 : e.length,
            s = [];
        for (const h of e) 0 < h && (i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(
            h)) && s.push(i);
        if (s.length < o) return t.push({
            IconKey: "T_RoleDevelopTag2",
            DescKey: "RoleProject_ChoseRole_PhantomTips01"
        }), !1;
        if (this.pt0(s) < o) return t.push({
            IconKey: "T_RoleDevelopTag2",
            DescKey: "RoleProject_ChoseRole_PhantomTips01"
        }), !1;
        for (const n of s)
            if (n.GetQuality() < this._t0) return t.push({
                IconKey: "T_RoleDevelopTag2",
                DescKey: "RoleProject_ChoseRole_PhantomTips02"
            }), !1;
        for (const a of s) {
            var r = 0 < this.ut0 ? this.ut0 : a.GetLevelLimit();
            if (a.GetPhantomLevel() < r) return t.push({
                IconKey: "T_RoleDevelopTag2",
                DescKey: "RoleProject_ChoseRole_PhantomTips03"
            }), !1
        }
        for (const l of s)
            if (l.GetIfHaveUnIdentifySubProp() || l.GetIfHaveLockSubProp()) return t.push({
                IconKey: "T_RoleDevelopTag2",
                DescKey: "RoleProject_ChoseRole_PhantomTips04"
            }), !1;
        return !0
    }
    pt0(e) {
        var t = PhantomDataBase_1.PhantomDataBase.CalculateFetterByPhantomBattleData(e);
        if (!t) return 0;
        var i, o, s = new Set;
        for ([i, o] of t) {
            var r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupFetterDataById(i);
            if (r)
                for (var [h] of r)
                    if (o >= h) {
                        s.add(i);
                        break
                    }
        }
        let n = 0;
        for (const a of e) s.has(a.GetFetterGroupId()) && n++;
        return n
    }
    Ct0(e, t, i) {
        return !!t.IsSkillPlanFinished() || (i.push({
            IconKey: "T_RoleDevelopTag3",
            DescKey: "RoleProject_ChoseRole_SkillTips01"
        }), !1)
    }
    dt0(e, t, i) {
        var e = [...e.GetRoleUpgradeNeedItems(), ...e.GetRoleBreachNeedItems(), ...e
            .GetWeaponUpgradeNeedItems(), ...e.GetWeaponBreachNeedItems(), ...e.GetSkillPlanNeedItems()
            ],
            o = new Map;
        for (const a of e) o.set(a.ItemId, (o.get(a.ItemId) ?? 0) + a.Count);
        var s, r, h = [];
        for ([s, r] of o) h.push({
            ItemId: s,
            Count: r
        });
        let n = h;
        if (t) {
            const l = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig()
                .UnknownItemId;
            n = h.filter(e => e.ItemId !== l)
        }
        RoleDevelopUtil_1.RoleDevelopUtil.CheckIsAllNeedItemsEnough(n) ? i.push({
            IconKey: "T_RoleDevelopTag1",
            DescKey: "RoleProject_ChoseRole_ItemTips02"
        }) : i.push({
            IconKey: "T_RoleDevelopTag2",
            DescKey: "RoleProject_ChoseRole_ItemTips01"
        })
    }
    at0(e) {
        this.tFe.DeselectCurrentGridProxy(), this.JVp.DeselectCurrentGridProxy(), this.JVp.SelectGridProxyByKey(
            e.GetId()), this.ZVp = e, this.e5p = !0, this.t5t()
    }
    st0(e) {
        this.tFe.DeselectCurrentGridProxy(), this.JVp.DeselectCurrentGridProxy(), this.tFe.SelectGridProxyByKey(
            e.GetId()), this.ZVp = e, this.e5p = !1, this.t5t()
    }
    Vl0(e) {
        return !RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(e)
    }
}
exports.RoleDevelopSelectTargetView = RoleDevelopSelectTargetView;
//# sourceMappingURL=RoleDevelopSelectTargetView.js.map
