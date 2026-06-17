"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleRoleInfoView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    KscEnv_1 = require("../../../../../../KuroSimpleCombat/KscEnv"),
    KscSubControllerBase_1 = require("../../../../../../KuroSimpleCombat/KscSubControllerBase"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    PinballAttributeItem_1 = require("../Role/PinballAttributeItem"),
    PinballRoleHeadItem_1 = require("../Role/PinballRoleHeadItem");
class PinballBattleRoleInfoView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.tFe = void 0, this.kXC = void 0, this.qXC = void 0,
            this.GXC = void 0, this.RA_ = void 0, this.fr0 = 0, this.Cr0 = 0, this.ms0 = void 0, this.a5C =
        () => {
                var t = new PinballRoleHeadItem_1.PinballRoleHeadItem;
                return t.OnSelectCallBack = this.h5C, t
            }, this.h5C = t => {
                this.gs0(t), this.Ake(t.RoleConfig);
                var e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballBdConfigById(t.RoleConfig.Bd);
                this.TrySetTextureByPath(e?.MiddleIcon, this.GetTexture(0)), LguiUtil_1.LguiUtil
                    .TrySetLocalTextNew(this.GetText(1), ModelManager_1.ModelManager.PinballModel
                        ?.GetRoleNameByPinballRoleConfig(t.RoleConfig)), LguiUtil_1.LguiUtil.TrySetLocalTextNew(
                        this.GetText(2), "Pinball_Character_List_01", t.RoleConfig.IsTrail ? t.RoleConfig
                        .InitLevelId : ModelManager_1.ModelManager.PinballModel?.GetRoleLevel(t.RoleConfig.Id));
                var i, s, r, l, e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel
                    .GetKscEntityByRoleId(t.RoleConfig.Id);
                e ? (e = e.KscEntity?.GetSkillComp()) ? (i = e.AttrSet_) ? (l = (s = i.Attrs_.Get(3) ?? 0) / (
                            r = i.Attrs_.Get(2) ?? 0), this.GetSprite(4)
                        ?.SetWidth(l * this.fr0), this.GetText(3)
                        ?.SetText(s + "/" + r), l = i.Attrs_.Get(4) ?? 0, s = i.Attrs_.Get(50) ?? 0, this
                        .GetItem(19)
                        .SetUIActive(0 < l), this.GetSprite(6)
                        .SetUIActive(0 < l), 0 < l && (r = l / s, this.GetSprite(6)
                            .SetWidth(r * this.Cr0), this.GetText(5)
                            .SetText(l + "/" + s)), r = t.RoleConfig.SkillDisplayList, this.qXC?.RefreshByData(
                            r), l = this.OXC(i.Attrs_), this.GXC?.RefreshByData(l), this.FXC(e)) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("PinballBattle", 90, "找不到角色id对应的技能属性组件！RoleId：" + t
                        .RoleConfig.Id) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90,
                        "找不到角色id对应的技能组件！RoleId：" + t.RoleConfig.Id) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "PinballBattle", 90, "找不到角色id对应的KSC实体！RoleId：" + t.RoleConfig.Id)
            }, this.NXC = () => {
                var t = new PinballBattleRoleDetailTabItem;
                return t.OnSelectCallBack = this.VXC, t
            }, this.VXC = t => {
                switch (t) {
                    case 0:
                        this.GetScrollViewWithScrollbar(14)
                            ?.RootUIComp.SetUIActive(!0), this.GetScrollViewWithScrollbar(12)
                            ?.RootUIComp.SetUIActive(!1), this.GetScrollViewWithScrollbar(10)
                            ?.RootUIComp.SetUIActive(!1);
                        break;
                    case 1:
                        this.GetScrollViewWithScrollbar(14)
                            ?.RootUIComp.SetUIActive(!1), this.GetScrollViewWithScrollbar(12)
                            ?.RootUIComp.SetUIActive(!0), this.GetScrollViewWithScrollbar(10)
                            ?.RootUIComp.SetUIActive(!1);
                        break;
                    case 2:
                        this.GetScrollViewWithScrollbar(14)
                            ?.RootUIComp.SetUIActive(!1), this.GetScrollViewWithScrollbar(12)
                            ?.RootUIComp.SetUIActive(!1), this.GetScrollViewWithScrollbar(10)
                            ?.RootUIComp.SetUIActive(!0)
                }
            }, this.vtu = () => {
                return new PinballBattleRoleDetailSkillItem
            }, this.zLg = () => {
                return new PinballAttributeItem_1.PinballAttributeItem
            }, this.gDo = () => {
                return new PinballBattleRoleDetailBuffItem
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UISprite],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIScrollViewWithScrollbarComponent],
            [11, UE.UIItem],
            [12, UE.UIScrollViewWithScrollbarComponent],
            [13, UE.UIItem],
            [14, UE.UIScrollViewWithScrollbarComponent],
            [15, UE.UIItem],
            [16, UE.SpineSkeletonAnimationComponent],
            [17, UE.UIVerticalLayout],
            [18, UE.UIItem],
            [19, UE.UIItem]
        ]
    }
    OnStart() {
        this.aTd(), this.HXC(), this.K4C(), this.jXC(), this.$Cp(), this.fr0 = this.GetSprite(4)
            ?.GetWidth() ?? 0, this.Cr0 = this.GetSprite(6)
            ?.GetWidth() ?? 0
    }
    OnBeforeShow() {
        var e = [];
        for (let t = 0; t < this.OpenParam.RoleList.length; t++) {
            var i = this.OpenParam.RoleList[t],
                i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(i),
                i = {
                    RoleConfig: i,
                    IsSelected: 0 === t,
                    IsLocked: !1,
                    IsTrail: i.IsTrail,
                    NeedRedDot: !1
                };
            e.push(i)
        }
        this.tFe?.RefreshByData(e), this.h5C(e[0])
    }
    aTd() {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(17), this.a5C)
    }
    gs0(t) {
        this.ms0 && (this.ms0.IsSelected = !1, this.tFe?.RefreshGridProxyByKey(this.ms0.RoleConfig.Id)), t
            .IsSelected = !0, this.ms0 = t, this.tFe?.RefreshGridProxyByKey(t.RoleConfig.Id)
    }
    FXC(t) {
        var e = (0, puerts_1.$ref)(UE.NewMap(UE.KSC_DA_Buff, UE.BuiltinInt)),
            i = (t.GetAllBuffs(e), (0, puerts_1.$unref)(e)),
            s = [],
            r = i.Num();
        for (let t = 0; t < r; t++) {
            var l = i.GetKey(t),
                a = KscEnv_1.KscEnv.KscSubsystem?.GetKSCWorld()
                ?.LoadedBuffDa.Get(l),
                l = i.Get(l);
            void 0 !== a && void 0 !== l && (a = ModelManager_1.ModelManager.PinballModel?.CreateBuffView(a,
                l)) && s.push(a)
        }
        0 < s.length ? (s.sort((t, e) => e.Sort - t.Sort), this.RA_?.RefreshByData(s), this.GetItem(9)
            ?.SetUIActive(!1)) : (this.RA_?.RefreshByData(s), this.GetItem(9)
            ?.SetUIActive(!0))
    }
    OXC(i) {
        var s = [],
            t = ModelManager_1.ModelManager.PinballModel.ActivityData.Id,
            t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballActivityConfigByActivityId(t);
        if (t) {
            var r = t.BattleAttrShowList;
            for (let e = 0; e < r.length; e++) {
                var l = r[e],
                    a = ConfigManager_1.ConfigManager.PinballConfig.GetPinballPropertyIndexConfigById(l);
                if (a) {
                    let t = 0;
                    switch (l) {
                        case 3:
                            var o = i.Get(7) ?? 0,
                                h = i.Get(11) ?? 0,
                                n = i.Get(54) ?? 0;
                            t = Math.ceil(o * (1 + h * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND) + n);
                            break;
                        case 7:
                            t = (i.Get(9) ?? 0) + 1e4;
                            break;
                        default:
                            t = i.Get(a.KscAttrType) ?? 0
                    }
                    var _ = {
                        IsBgShow: e % 2 == 1,
                        AttributeConfig: a,
                        AttributeValue: t
                    };
                    s.push(_)
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Pinball", 87, "属性配置不存在", ["attrId", l])
            }
        }
        return s
    }
    async Ake(t) {
        await this.SetSpineAssetByPath(t.SpineAtlasPath, t.SpineSkeletonDataPath, this.GetSpine(16)), this
            .GetSpine(16)
            ?.SetAnimation(0, "Idle_Fight", !0)
    }
    HXC() {
        this.kXC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7), this.NXC);
        this.kXC?.RefreshByData([0, 1, 2], () => {
            this.kXC?.SelectGridProxy(0, !0)
        })
    }
    K4C() {
        this.qXC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(10), this
            .vtu)
    }
    jXC() {
        this.GXC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(12), this
            .zLg)
    }
    $Cp() {
        this.RA_ = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(14), this
            .gDo)
    }
}
exports.PinballBattleRoleInfoView = PinballBattleRoleInfoView;
class PinballBattleRoleDetailTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnSelectCallBack = void 0, this.Yai = t => {
            1 === t && this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex, this.DisplayIndex, !0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Yai]
        ]
    }
    Refresh(t, e, i) {
        let s = void 0;
        switch (this.Pe = t) {
            case 0:
                s = "Pinaball_inside_State";
                break;
            case 1:
                s = "Pinaball_inside_Attribute";
                break;
            case 2:
                s = "Pinaball_inside_Skill"
        }
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), s)
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(1, t), this.OnSelectCallBack?.(this.Pe)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(0, t)
    }
}
class PinballBattleRoleDetailSkillItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UISprite]
        ]
    }
    Refresh(t) {
        var e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballSkillDisplayConfigById(t);
        e ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(
            this.GetText(1), e.Desc, ...e.ValueList)) : Log_1.Log.CheckError() && Log_1.Log.Error("Pinball",
            87, "技能配置不存在", ["skillId", t])
    }
}
class PinballBattleRoleDetailBuffItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIText]
        ]
    }
    Refresh(t, e, i) {
        var s = ConfigManager_1.ConfigManager.PinballConfig.GetPinballBuffConfigById(t.BuffId);
        s ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), s.BuffName), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), s.BuffDesc, ...s.BuffParam), 0 === t.BuffType ? this
            .TrySetSpriteByPath(s.BuffIcon, this.GetSprite(2), !1) : (s = ControllerHolder_1
                .ControllerHolder.KuroSimpleCombatController.CurSubModel.WorldConfigCache?.CommonBuffIconMap
                .get(t.BuffType), this.TrySetSpriteByPath(s, this.GetSprite(2), !1)), this.GetText(3)
            ?.SetText("x" + t.BuffCount)) : Log_1.Log.CheckError() && Log_1.Log.Error("Pinball", 87,
            "Buff配置不存在", ["buffId", t.BuffId])
    }
}
//# sourceMappingURL=PinballBattleRoleInfoTabView.js.map
