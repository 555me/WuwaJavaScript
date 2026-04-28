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
        super(...arguments), this.OpenParam = void 0, this.tFe = void 0, this.xHC = void 0, this.BHC = void 0, this.kHC = void 0, this.RA_ = void 0, this.bqC = () => {
            var e = new PinballRoleHeadItem_1.PinballRoleHeadItem;
            return e.OnSelectCallBack = this.HOC, e
        }, this.HOC = e => {
            e.IsSelected = !0, this.Ake(e.RoleConfig);
            var t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballBdConfigById(e.RoleConfig.Bd);
            this.TrySetTextureByPath(t?.MiddleIcon, this.GetTexture(0)), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), ModelManager_1.ModelManager.PinballModel?.GetRoleNameByPinballRoleConfig(e.RoleConfig)), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), "Pinball_Character_List_01", e.RoleConfig.IsTrail ? e.RoleConfig.InitLevelId : ModelManager_1.ModelManager.PinballModel?.GetRoleLevel(e.RoleConfig.Id));
            var i, r, s, t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.GetKscEntityByRoleId(e.RoleConfig.Id);
            t ? (t = t.KscEntity?.GetSkillComp()) ? (i = t.AttrSet_) ? (r = i.Attrs_.Get(3) ?? 0, s = i.Attrs_.Get(2) ?? 0, this.GetSprite(4)?.SetFillAmount(r / s), this.GetText(3)?.SetText(r + "/" + s), r = i.Attrs_.Get(4) ?? 0, s = i.Attrs_.Get(50) ?? 0, this.GetItem(19).SetUIActive(0 < r), this.GetSprite(6).SetUIActive(0 < r), 0 < r && (this.GetSprite(6).SetFillAmount(r / s), this.GetText(5).SetText(r + "/" + s)), r = e.RoleConfig.SkillDisplayList, this.BHC?.RefreshByData(r), s = this.qHC(i.Attrs_), this.kHC?.RefreshByData(s), this.GHC(t)) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "找不到角色id对应的技能属性组件！RoleId：" + e.RoleConfig.Id) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "找不到角色id对应的技能组件！RoleId：" + e.RoleConfig.Id) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "找不到角色id对应的KSC实体！RoleId：" + e.RoleConfig.Id)
        }, this.OHC = () => {
            var e = new PinballBattleRoleDetailTabItem;
            return e.OnSelectCallBack = this.FHC, e
        }, this.FHC = e => {
            switch (e) {
                case 0:
                    this.GetScrollViewWithScrollbar(14)?.RootUIComp.SetUIActive(!0), this.GetScrollViewWithScrollbar(12)?.RootUIComp.SetUIActive(!1), this.GetScrollViewWithScrollbar(10)?.RootUIComp.SetUIActive(!1);
                    break;
                case 1:
                    this.GetScrollViewWithScrollbar(14)?.RootUIComp.SetUIActive(!1), this.GetScrollViewWithScrollbar(12)?.RootUIComp.SetUIActive(!0), this.GetScrollViewWithScrollbar(10)?.RootUIComp.SetUIActive(!1);
                    break;
                case 2:
                    this.GetScrollViewWithScrollbar(14)?.RootUIComp.SetUIActive(!1), this.GetScrollViewWithScrollbar(12)?.RootUIComp.SetUIActive(!1), this.GetScrollViewWithScrollbar(10)?.RootUIComp.SetUIActive(!0)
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
        this.aTd(), this.NHC(), this.wOC(), this.VHC(), this.qsp()
    }
    OnBeforeShow() {
        var e = [];
        for (const i of this.OpenParam.RoleList) {
            var t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(i),
                t = {
                    RoleConfig: t,
                    IsSelected: !1,
                    IsLocked: !1,
                    IsTrail: t.IsTrail,
                    NeedRedDot: !1
                };
            e.push(t)
        }
        this.tFe?.RefreshByData(e, () => {
            this.tFe?.SelectGridProxy(0, !0)
        })
    }
    aTd() {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(17), this.bqC)
    }
    GHC(e) {
        var t = (0, puerts_1.$ref)(UE.NewMap(UE.KSC_DA_Buff, UE.BuiltinInt)),
            i = (e.GetAllBuffs(t), (0, puerts_1.$unref)(t)),
            r = [],
            s = i.Num();
        for (let e = 0; e < s; e++) {
            var l = i.GetKey(e),
                a = KscEnv_1.KscEnv.KscSubsystem?.GetKSCWorld()?.LoadedBuffDa.Get(l),
                l = i.Get(l);
            void 0 !== a && void 0 !== l && (a = ModelManager_1.ModelManager.PinballModel?.CreateBuffView(a, l)) && r.push(a)
        }
        0 < r.length ? (r.sort((e, t) => t.Sort - e.Sort), this.RA_?.RefreshByData(r), this.GetItem(9)?.SetUIActive(!1)) : (this.RA_?.RefreshByData(r), this.GetItem(9)?.SetUIActive(!0))
    }
    qHC(i) {
        var r = [],
            e = ModelManager_1.ModelManager.PinballModel.ActivityData.Id,
            e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballActivityConfigByActivityId(e);
        if (e) {
            var s = e.BattleAttrShowList;
            for (let t = 0; t < s.length; t++) {
                var l = s[t],
                    a = ConfigManager_1.ConfigManager.PinballConfig.GetPinballPropertyIndexConfigById(l);
                if (a) {
                    let e = 0;
                    switch (l) {
                        case 3:
                            var o = i.Get(7) ?? 0,
                                n = i.Get(11) ?? 0,
                                h = i.Get(54) ?? 0;
                            e = Math.ceil(o * (1 + n * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND) + h);
                            break;
                        case 7:
                            e = (i.Get(9) ?? 0) + 1e4;
                            break;
                        default:
                            e = i.Get(a.KscAttrType) ?? 0
                    }
                    var _ = {
                        IsBgShow: t % 2 == 1,
                        AttributeConfig: a,
                        AttributeValue: e
                    };
                    r.push(_)
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Pinball", 87, "属性配置不存在", ["attrId", l])
            }
        }
        return r
    }
    async Ake(e) {
        await this.SetSpineAssetByPath(e.SpineAtlasPath, e.SpineSkeletonDataPath, this.GetSpine(16)), this.GetSpine(16)?.SetAnimation(0, "Idle_Fight", !0)
    }
    NHC() {
        this.xHC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7), this.OHC);
        this.xHC?.RefreshByData([0, 1, 2], () => {
            this.xHC?.SelectGridProxy(0, !0)
        })
    }
    wOC() {
        this.BHC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(10), this.vtu)
    }
    VHC() {
        this.kHC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(12), this.zLg)
    }
    qsp() {
        this.RA_ = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(14), this.gDo)
    }
}
exports.PinballBattleRoleInfoView = PinballBattleRoleInfoView;
class PinballBattleRoleDetailTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnSelectCallBack = void 0, this.Yai = e => {
            1 === e && this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex, this.DisplayIndex, !0)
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
    Refresh(e, t, i) {
        let r = void 0;
        switch (this.Pe = e) {
            case 0:
                r = "Pinaball_inside_State";
                break;
            case 1:
                r = "Pinaball_inside_Attribute";
                break;
            case 2:
                r = "Pinaball_inside_Skill"
        }
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), r)
    }
    OnSelected(e) {
        this.GetExtendToggle(0)?.SetToggleState(1, e), this.OnSelectCallBack?.(this.Pe)
    }
    OnDeselected(e) {
        this.GetExtendToggle(0)?.SetToggleState(0, e)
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
    Refresh(e) {
        var t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballSkillDisplayConfigById(e);
        t ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Desc, ...t.ValueList)) : Log_1.Log.CheckError() && Log_1.Log.Error("Pinball", 87, "技能配置不存在", ["skillId", e])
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
    Refresh(e, t, i) {
        var r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballBuffConfigById(e.BuffId);
        r ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), r.BuffName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), r.BuffDesc, ...r.BuffParam), 0 === e.BuffType ? this.TrySetSpriteByPath(r.BuffIcon, this.GetSprite(2), !1) : (r = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.WorldConfigCache?.CommonBuffIconMap.get(e.BuffType), this.TrySetSpriteByPath(r, this.GetSprite(2), !1)), this.GetText(3)?.SetText("x" + e.BuffCount)) : Log_1.Log.CheckError() && Log_1.Log.Error("Pinball", 87, "Buff配置不存在", ["buffId", e.BuffId])
    }
}
//# sourceMappingURL=PinballBattleRoleInfoTabView.js.map