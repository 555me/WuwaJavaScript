"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleAttributeTabView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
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
        super(...arguments), this.Proxy = void 0, this.fVl = -1, this.KA1 = [], this.fOC = [], this.COC = [], this.pOC = [], this.nvt = void 0, this.vOC = void 0, this.yOC = void 0, this.GEo = [], this.SOC = [], this.Odo = void 0, this.MOC = void 0, this.EOC = void 0, this.HF1 = e => {
            var i;
            this.fVl !== e && (i = this.fVl, this.fVl = e, this.KA1[i].IsSelected = !1, this.GEo[i].RefreshSelectState(!1), this.KA1[e].IsSelected = !0, this.GEo[e].RefreshSelectState(!1), this.SOC[i].SetUIActive(!1), this.SOC[e].SetUIActive(!0), this.RefreshCurTabView())
        }, this.zLg = () => new PinballAttributeItem_1.PinballAttributeItem, this.IOC = () => new PinballRoleSkillDetailItem_1.PinballRoleSkillDetailItem, this.TOC = () => new PinballRoleClassItem_1.PinballRoleClassItem, this.ROC = e => {
            var i, t;
            this.Proxy && (i = this.Proxy.GetActivityData()) && (t = this.Proxy.GetRoleData()) && ActivityControllerHolder_1.ActivityControllerHolder.PinballController.PinballRoleLevelUpRequestAsync(i.Id, t.GetId(), e).then(() => {
                this.RefreshView()
            })
        }, this.LOC = (e, i, t) => {
            e === this.Proxy?.GetActivityData()?.Id && i === this.Proxy?.GetRoleData()?.GetId() && this.RefreshView()
        }, this.EVC = () => {
            if (this.Proxy) {
                var e = this.Proxy.GetActivityData();
                if (e) {
                    var i = [],
                        e = e.Id,
                        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballActivityConfigByActivityId(e);
                    if (e) {
                        var t = e.AttrShowList,
                            s = this.Proxy.GetRoleData();
                        for (let e = 0; e < t.length; e++) {
                            var a = t[e],
                                r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballPropertyIndexConfigById(a);
                            r && (r = {
                                IsBgShow: e % 2 == 1,
                                AttributeConfig: r,
                                AttributeValue: s.GetAttribute(a),
                                IsExpanded: !1
                            }, i.push(r))
                        }
                        UiManager_1.UiManager.OpenView("PinballAttributeDetailView", i)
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
            [8, this.EVC]
        ]
    }
    async OnBeforeStartAsync() {
        this.bOC(), this.wOC(), this.POC(), await Promise.all([this.AOC(), this.UOC()])
    }
    OnBeforeShow() {
        this.Proxy = this.ExtraParams, this.RefreshView()
    }
    async OnShowAsyncImplementImplement() {
        await this.UiViewSequence?.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleLevelUp, this.LOC)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleLevelUp, this.LOC)
    }
    async OnHideAsyncImplementImplement() {
        await this.UiViewSequence?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    async AOC() {
        var e = new PinballRoleAttributeTabItem_1.PinballRoleAttributeTabItem,
            i = new PinballRoleAttributeTabItem_1.PinballRoleAttributeTabItem,
            t = (this.GEo.push(e, i), this.SOC.push(this.GetItem(5), this.GetScrollViewWithScrollbar(11).RootUIComp), await Promise.all([e.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()), i.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())]), {
                TabIndex: this.fVl = 0,
                IsSelected: !0,
                OnSelectedDelegate: this.HF1
            }),
            s = {
                TabIndex: 1,
                IsSelected: !1,
                OnSelectedDelegate: this.HF1
            };
        this.KA1.push(t, s), e.Refresh(t), i.Refresh(s);
        for (let e = 0; e < 1; e++) this.SOC[e].SetUIActive(e === this.fVl)
    }
    async UOC() {
        this.Odo = new PinballRoleLevelUpButtonItem_1.PinballRoleLevelUpButtonItem, this.MOC = new PinballRoleLevelUpButtonItem_1.PinballRoleLevelUpButtonItem, this.EOC = new PinballRoleLevelUpButtonItem_1.PinballRoleLevelUpButtonItem, await Promise.all([this.Odo.CreateThenShowByActorAsync(this.GetItem(13).GetOwner()), this.MOC.CreateThenShowByActorAsync(this.GetItem(15).GetOwner()), this.EOC.CreateThenShowByActorAsync(this.GetItem(16).GetOwner())])
    }
    bOC() {
        this.nvt = new GenericLayout_1.GenericLayout(this.GetLayoutBase(6), this.zLg, this.GetItem(7).GetOwner())
    }
    wOC() {
        this.vOC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(11), this.IOC, this.GetItem(12).GetOwner())
    }
    POC() {
        this.yOC = new GenericLayout_1.GenericLayout(this.GetLayoutBase(9), this.TOC, this.GetItem(10).GetOwner())
    }
    RefreshView() {
        this.RefreshRoleInfo(), this.RefreshCurTabView()
    }
    RefreshRoleInfo() {
        var e, i, t, s;
        this.Proxy && (s = this.Proxy.GetRoleData(), e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(s.GetId())) && (t = ModelManager_1.ModelManager.PinballModel.GetRoleNameByPinballRoleConfig(e), s = s.GetLevel(), i = ModelManager_1.ModelManager.PinballModel.GetMaxLevelByPinballRoleConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Pinball_Character_level_01", s.toString(), i.toString()), t = e.Bd, s = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleBdConfigById(t)) && (this.SetTextureByPath(s.Icon, this.GetTexture(0)), this.RefreshLevelUpItems(), this.RefreshStateItem())
    }
    DOC() {
        if (this.pOC.length = 0, this.Proxy) {
            this.pOC.length = 0;
            var e = this.Proxy.GetRoleData().GetConfig();
            if (e) {
                var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleBdConfigById(e.Bd);
                if (i) {
                    const s = {
                        Name: i.BdName,
                        IconPath: i.Icon,
                        BgColor: i.BgColor
                    };
                    this.pOC.push(s);
                    for (const a of e.PinballClass) {
                        var t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballClassConfigById(a);
                        if (t) {
                            const s = {
                                Name: t.PinballClassName,
                                IconPath: t.Icon,
                                BgColor: t.BgColor
                            };
                            this.pOC.push(s)
                        }
                    }
                }
            }
        }
    }
    RefreshClassLayout() {
        this.DOC(), this.yOC?.RefreshByData(this.pOC)
    }
    xOC() {
        if (this.Proxy) {
            this.fOC.length = 0;
            var e = this.Proxy.GetActivityData().Id,
                e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballActivityConfigByActivityId(e);
            if (e) {
                var i = e.MainAttrShowList,
                    t = this.Proxy.GetRoleData();
                for (let e = 0; e < i.length; e++) {
                    var s = i[e],
                        a = ConfigManager_1.ConfigManager.PinballConfig.GetPinballPropertyIndexConfigById(s);
                    a && (a = {
                        IsBgShow: e % 2 == 1,
                        AttributeConfig: a,
                        AttributeValue: t.GetAttribute(s)
                    }, this.fOC.push(a))
                }
            }
        }
    }
    RefreshAttributeView() {
        this.xOC(), this.nvt?.RefreshByData(this.fOC), this.RefreshClassLayout()
    }
    BOC() {
        if (this.Proxy) {
            this.COC.length = 0;
            var e = this.Proxy.GetRoleData().GetConfig();
            if (e)
                for (const t of e.SkillDisplayList) {
                    var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballSkillDisplayConfigById(t);
                    i && this.COC.push(i)
                }
        }
    }
    RefreshSkillTabView() {
        this.BOC(), this.vOC?.RefreshByData(this.COC)
    }
    RefreshCurTabView() {
        0 === this.fVl ? this.RefreshAttributeView() : 1 === this.fVl && this.RefreshSkillTabView()
    }
    kOC(e, i) {
        var t, s, a = this.Proxy?.GetActivityData(),
            r = this.Proxy?.GetRoleData(),
            l = r?.GetConfig();
        if (a && r && l) return a = a.Id, a = ModelManager_1.ModelManager.PinballModel.GetRoleLevelUpCostItemId(a), t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(a), s = (r = r.GetLevel()) + e, l = ModelManager_1.ModelManager.PinballModel.GetRoleLevelUpCostCount(l.GradeUpGroup, r, s), {
            Times: e,
            IsToMaxLevel: i,
            ConfirmDelegate: this.ROC,
            CostItemData: {
                ItemId: a,
                Count: t,
                Cost: l
            }
        }
    }
    RefreshLevelUpItems() {
        var i = this.Proxy?.GetRoleData();
        if (i) {
            var t = i.GetId(),
                s = i.IsLocked();
            if (this.GetItem(13)?.SetUIActive(!1), s) return this.GetItem(14)?.SetUIActive(!1), (s = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigByRoleId(t)) ? void LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(19), "Pinball_Character_lockedinfo", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s.Name)) : void 0;
            s = i.GetLevel(), i = ModelManager_1.ModelManager.PinballModel.GetMaxLevelByPinballByRoleId(t);
            if (s === i) this.GetItem(14)?.SetUIActive(!1);
            else {
                this.GetItem(14)?.SetUIActive(!0);
                t = this.kOC(1, !1), i = i - s;
                let e = void 0;
                e = i < PinballDefine_1.PINBALL_ROLE_MULTIPLE_LEVEL_UP_TIMES ? this.kOC(i, !0) : this.kOC(PinballDefine_1.PINBALL_ROLE_MULTIPLE_LEVEL_UP_TIMES, !1), t && this.MOC?.Refresh(t), e && this.EOC?.Refresh(e)
            }
        }
    }
    RefreshStateItem() {
        if (this.Proxy) {
            var i = this.Proxy.GetRoleData();
            if (i) {
                var t = this.Proxy?.GetRoleData()?.IsLocked() ?? !0;
                let e = !1;
                this.GetItem(18)?.SetUIActive(t), t || (e = ModelManager_1.ModelManager.PinballModel.IsRoleMaxLevel(i.GetId())), this.GetItem(17)?.SetUIActive(e)
            }
        }
    }
    RefreshByRoleChange() {
        this.RefreshView()
    }
}
exports.PinballRoleAttributeTabView = PinballRoleAttributeTabView;
//# sourceMappingURL=PinballRoleAttributeTabView.js.map