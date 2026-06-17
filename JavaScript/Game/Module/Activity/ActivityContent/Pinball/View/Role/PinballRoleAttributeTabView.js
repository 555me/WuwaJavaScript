"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleAttributeTabView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    PinballDefine_1 = require("../../PinballDefine"),
    PinballAttributeItem_1 = require("./PinballAttributeItem"),
    PinballRoleAttributeTabItem_1 = require("./PinballRoleAttributeTabItem"),
    PinballRoleClassItem_1 = require("./PinballRoleClassItem"),
    PinballRoleLevelUpButtonItem_1 = require("./PinballRoleLevelUpButtonItem"),
    PinballRoleSkillDetailItem_1 = require("./PinballRoleSkillDetailItem");
class PinballRoleAttributeTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.Proxy = void 0, this.fVl = -1, this.KA1 = [], this.x4C = [], this.B4C = [],
            this.k4C = [], this.nvt = void 0, this.q4C = void 0, this.O4C = void 0, this.GEo = [], this
        .G4C = [], this.Odo = void 0, this.F4C = void 0, this.N4C = void 0, this.HF1 = i => {
                var t;
                this.fVl !== i && (t = this.fVl, this.fVl = i, this.KA1[t].IsSelected = !1, this.GEo[t]
                    .RefreshSelectState(!1), this.KA1[i].IsSelected = !0, this.GEo[i].RefreshSelectState(!
                    1), this.G4C[t].SetUIActive(!1), this.G4C[i].SetUIActive(!0), this.RefreshCurTabView())
            }, this.zLg = () => new PinballAttributeItem_1.PinballAttributeItem, this.V4C = () =>
            new PinballRoleSkillDetailItem_1.PinballRoleSkillDetailItem, this.H4C = () =>
            new PinballRoleClassItem_1.PinballRoleClassItem, this.j4C = i => {
                var t, e;
                this.Proxy && (t = this.Proxy.GetActivityData()) && (e = this.Proxy.GetRoleData()) &&
                    ActivityControllerHolder_1.ActivityControllerHolder.PinballController
                    .PinballRoleLevelUpRequestAsync(t.Id, e.GetId(), i)
                    .then(() => {
                        this.RefreshView()
                    })
            }, this.$4C = (i, t, e) => {
                i === this.Proxy?.GetActivityData()
                    ?.Id && t === this.Proxy?.GetRoleData()
                    ?.GetId() && this.RefreshView()
            }, this.yWC = () => {
                if (this.Proxy) {
                    var i = this.Proxy.GetActivityData();
                    if (i) {
                        var t = [],
                            i = i.Id,
                            i = ConfigManager_1.ConfigManager.PinballConfig
                            .GetPinballActivityConfigByActivityId(i);
                        if (i) {
                            var e = i.AttrShowList,
                                s = this.Proxy.GetRoleData();
                            for (let i = 0; i < e.length; i++) {
                                var a = e[i],
                                    r = ConfigManager_1.ConfigManager.PinballConfig
                                    .GetPinballPropertyIndexConfigById(a);
                                r && (r = {
                                    IsBgShow: i % 2 == 1,
                                    AttributeConfig: r,
                                    AttributeValue: s.GetAttribute(a),
                                    IsExpanded: !1
                                }, t.push(r))
                            }
                            UiManager_1.UiManager.OpenView("PinballAttributeDetailView", t)
                        }
                    }
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UILayoutBase],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UILayoutBase],
            [10, UE.UIItem],
            [11, UE.UIScrollViewWithScrollbarComponent],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIText]
        ], this.BtnBindInfo = [
            [8, this.yWC]
        ]
    }
    async OnBeforeStartAsync() {
        this.W4C(), this.K4C(), this.Q4C(), await Promise.all([this.X4C(), this.Y4C()])
    }
    OnBeforeShow() {
        this.Proxy = this.ExtraParams, this.RefreshView(), this.UiViewSequence?.PlayOrReplaySequenceByName(
            "Start")
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleLevelUp, this.$4C)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleLevelUp, this.$4C)
    }
    async X4C() {
        var i = new PinballRoleAttributeTabItem_1.PinballRoleAttributeTabItem,
            t = new PinballRoleAttributeTabItem_1.PinballRoleAttributeTabItem,
            e = (this.GEo.push(i, t), this.G4C.push(this.GetItem(5), this.GetScrollViewWithScrollbar(11)
                .RootUIComp), await Promise.all([i.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), t.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner())]), {
                TabIndex: this.fVl = 0,
                IsSelected: !0,
                OnSelectedDelegate: this.HF1
            }),
            s = {
                TabIndex: 1,
                IsSelected: !1,
                OnSelectedDelegate: this.HF1
            };
        this.KA1.push(e, s), i.Refresh(e), t.Refresh(s);
        for (let i = 0; i < 1; i++) this.G4C[i].SetUIActive(i === this.fVl)
    }
    async Y4C() {
        this.Odo = new PinballRoleLevelUpButtonItem_1.PinballRoleLevelUpButtonItem, this.F4C =
            new PinballRoleLevelUpButtonItem_1.PinballRoleLevelUpButtonItem, this.N4C =
            new PinballRoleLevelUpButtonItem_1.PinballRoleLevelUpButtonItem, await Promise.all([this.Odo
                .CreateThenShowByActorAsync(this.GetItem(13)
                    .GetOwner()), this.F4C.CreateThenShowByActorAsync(this.GetItem(15)
                    .GetOwner()), this.N4C.CreateThenShowByActorAsync(this.GetItem(16)
                    .GetOwner())
            ])
    }
    W4C() {
        this.nvt = new GenericLayout_1.GenericLayout(this.GetLayoutBase(6), this.zLg, this.GetItem(7)
            .GetOwner())
    }
    K4C() {
        this.q4C = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(11), this
            .V4C, this.GetItem(12)
            .GetOwner())
    }
    Q4C() {
        this.O4C = new GenericLayout_1.GenericLayout(this.GetLayoutBase(9), this.H4C, this.GetItem(10)
            .GetOwner())
    }
    RefreshView() {
        this.RefreshRoleInfo(), this.RefreshCurTabView()
    }
    RefreshRoleInfo() {
        var i, t, e, s;
        this.Proxy && (s = this.Proxy.GetRoleData(), i = ConfigManager_1.ConfigManager.PinballConfig
            .GetPinballRoleConfigById(s.GetId())) && (e = ModelManager_1.ModelManager.PinballModel
            .GetRoleNameByPinballRoleConfig(i), s = s.GetLevel(), t = ModelManager_1.ModelManager
            .PinballModel.GetMaxLevelByPinballRoleConfig(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(1), e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                "Pinball_Character_level_01", s.toString(), t.toString()), e = i.Bd, s = ConfigManager_1
            .ConfigManager.PinballConfig.GetPinballRoleBdConfigById(e)) && (this.SetTextureByPath(s
            .MiddleIcon, this.GetTexture(0)), this.RefreshLevelUpItems(), this.RefreshStateItem())
    }
    z4C() {
        if (this.k4C.length = 0, this.Proxy) {
            this.k4C.length = 0;
            var i = this.Proxy.GetRoleData()
                .GetConfig();
            if (i) {
                var t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleBdConfigById(i.Bd);
                if (t) {
                    const s = {
                        Name: t.BdName,
                        IconPath: t.Icon,
                        BgColor: t.BgColor
                    };
                    this.k4C.push(s);
                    for (const a of i.PinballClass) {
                        var e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballClassConfigById(a);
                        if (e) {
                            const s = {
                                Name: e.PinballClassName,
                                IconPath: e.Icon,
                                BgColor: e.BgColor
                            };
                            this.k4C.push(s)
                        }
                    }
                }
            }
        }
    }
    RefreshClassLayout() {
        this.z4C(), this.O4C?.RefreshByData(this.k4C)
    }
    J4C() {
        if (this.Proxy) {
            this.x4C.length = 0;
            var i = this.Proxy.GetActivityData()
                .Id,
                i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballActivityConfigByActivityId(i);
            if (i) {
                var e = i.MainAttrShowList,
                    s = this.Proxy.GetRoleData();
                for (let t = 0; t < e.length; t++) {
                    var a = e[t],
                        r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballPropertyIndexConfigById(a);
                    if (r) {
                        let i = s.GetAttribute(a);
                        7 === a && (i += 1e4);
                        a = {
                            IsBgShow: t % 2 == 1,
                            AttributeConfig: r,
                            AttributeValue: i
                        };
                        this.x4C.push(a)
                    }
                }
            }
        }
    }
    RefreshAttributeView() {
        this.J4C(), this.nvt?.RefreshByData(this.x4C), this.RefreshClassLayout()
    }
    Z4C() {
        if (this.Proxy) {
            this.B4C.length = 0;
            var i = this.Proxy.GetRoleData()
                .GetConfig();
            if (i)
                for (const e of i.SkillDisplayList) {
                    var t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballSkillDisplayConfigById(e);
                    t && this.B4C.push(t)
                }
        }
    }
    RefreshSkillTabView() {
        this.Z4C(), this.q4C?.RefreshByData(this.B4C)
    }
    RefreshCurTabView() {
        0 === this.fVl ? this.RefreshAttributeView() : 1 === this.fVl && this.RefreshSkillTabView()
    }
    e5C(i, t) {
        var e, s, a = this.Proxy?.GetActivityData(),
            r = this.Proxy?.GetRoleData(),
            l = r?.GetConfig();
        if (a && r && l) return a = a.Id, a = ModelManager_1.ModelManager.PinballModel.GetRoleLevelUpCostItemId(
            a), e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(a), s = (r = r
            .GetLevel()) + i, l = ModelManager_1.ModelManager.PinballModel.GetRoleLevelUpCostCount(l
            .GradeUpGroup, r, s), {
            Times: i,
            IsToMaxLevel: t,
            ConfirmDelegate: this.j4C,
            CostItemData: {
                ItemId: a,
                Count: e,
                Cost: l
            }
        }
    }
    RefreshLevelUpItems() {
        var t = this.Proxy?.GetRoleData();
        if (t) {
            var e = t.GetId(),
                s = t.IsLocked();
            if (this.GetItem(13)
                ?.SetUIActive(!1), s) return this.GetItem(14)
                ?.SetUIActive(!1), (s = ConfigManager_1.ConfigManager.PinballConfig
                    .GetPinballLevelConfigByRoleId(e)) ? void LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(19), "Pinball_Character_lockedinfo", MultiTextLang_1.configMultiTextLang
                    .GetLocalTextNew(s.Name)) : void 0;
            s = t.GetLevel(), t = ModelManager_1.ModelManager.PinballModel.GetMaxLevelByPinballByRoleId(e);
            if (s === t) this.GetItem(14)
                ?.SetUIActive(!1);
            else {
                this.GetItem(14)
                    ?.SetUIActive(!0);
                e = this.e5C(1, !1), t = t - s;
                let i = void 0;
                i = t < PinballDefine_1.PINBALL_ROLE_MULTIPLE_LEVEL_UP_TIMES ? this.e5C(t, !0) : this.e5C(
                        PinballDefine_1.PINBALL_ROLE_MULTIPLE_LEVEL_UP_TIMES, !1), e && this.F4C?.Refresh(e),
                    i && this.N4C?.Refresh(i)
            }
        }
    }
    RefreshStateItem() {
        if (this.Proxy) {
            var t = this.Proxy.GetRoleData();
            if (t) {
                var e = this.Proxy?.GetRoleData()
                    ?.IsLocked() ?? !0;
                let i = !1;
                this.GetItem(18)
                    ?.SetUIActive(e), e || (i = ModelManager_1.ModelManager.PinballModel.IsRoleMaxLevel(t
                    .GetId())), this.GetItem(17)
                    ?.SetUIActive(i)
            }
        }
    }
    RefreshByRoleChange() {
        this.RefreshView()
    }
}
exports.PinballRoleAttributeTabView = PinballRoleAttributeTabView;
//# sourceMappingURL=PinballRoleAttributeTabView.js.map
