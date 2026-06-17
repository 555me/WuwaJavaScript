"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryRoleTipItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    HonamiStoryUtil_1 = require("../../../HonamiStoryUtil"),
    HonamiStoryWeaponSuitInfoItem_1 = require("../../Items/HonamiStoryWeaponSuitInfoItem"),
    HonamiStoryWeaponTagItem_1 = require("../../Items/HonamiStoryWeaponTagItem"),
    HonamiStoryTipsPropertyItem_1 = require("./HonamiStoryTipsPropertyItem");
class HonamiStoryRoleTipItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$Yd = void 0, this.XYd = void 0, this.SkillLayout = void 0, this
            .PropertyLayout = void 0, this.ESc = void 0, this.LevelSequencePlayer = void 0, this.PNo = void 0,
            this.JYd = () => new HonamiStoryWeaponSuitInfoItem_1.HonamiStoryWeaponSuitInfoItem, this.yId = () =>
            new HonamiStoryTipsPropertyItem_1.HonamiStoryTipsTextItem, this.i0m = () =>
            new HonamiStoryTipsPropertyItem_1.HonamiStoryTipsPropertyItem, this.ySc = () =>
            new HonamiStoryWeaponTagItem_1.HonamiStoryWeaponTagItem, this.UFe = () => {
                ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                    ?.CloseTips(), this.GetExtendToggle(15)
                    ?.RootUIComp.SetUIActive(!1)
            }, this.r0m = () => {
                this.PNo && this.PNo(), this.ShowTips(!1)
            }, this.C4m = () => {
                this.s8l(), this.o0m()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIText],
            [0, UE.UIItem],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [2, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIVerticalLayout],
            [10, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [11, UE.UIButtonComponent],
            [14, UE.UIItem],
            [15, UE.UIExtendToggle],
            [16, UE.UIScrollViewWithScrollbarComponent],
            [17, UE.UIItem],
            [18, UE.UIMultiTemplateLayout],
            [19, UE.UIItem]
        ], this.BtnBindInfo = [
            [11, this.r0m],
            [15, this.UFe]
        ]
    }
    async OnBeforeStartAsync() {
        this.XYd = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.JYd), this.SkillLayout =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.yId), this.PropertyLayout =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9), this.i0m), this.ESc =
            new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(18), this.ySc), await super
            .OnBeforeStartAsync()
    }
    OnStart() {
        var e = {
            UiText: this.GetText(1),
            ViewType: 0,
            ReportType: 11
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e), this
            .LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        e = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
            .GetTipsOpen();
        this.GetExtendToggle(15)
            ?.RootUIComp.SetUIActive(e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnHonamiStorySkillDescModeChange, this.C4m)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStorySkillDescModeChange, this.C4m)
    }
    Refresh(e) {
        this.GetScrollViewWithScrollbar(16)
            ?.ScrollToTop(void 0, this.GetItem(0), !0), this.$Yd = e, this.RefreshItemTipsOpen(), this.s8l(),
            this.o0m(), this.ShowTips(!0)
    }
    RefreshItemTipsOpen() {
        var e;
        this.IsUiActiveInHierarchy() && (e = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
            .GetTipsOpen(), this.GetExtendToggle(15)
            ?.RootUIComp.SetUIActive(e))
    }
    s8l() {
        if (this.$Yd) {
            var e = this.$Yd.GetWeaponId(),
                t = 0 !== e;
            if (t) {
                var e = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponData(e),
                    i = ModelManager_1.ModelManager.HonamiStoryModel.GetSkillDescMode(),
                    r = i ? e.DescSimple : e.Desc,
                    i = i ? e.DescSimpleArgs : e.DescArgs,
                    r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), r, ...i), e.SuitId),
                    s = [];
                for (const o of r) s.push({
                    SuitId: o,
                    EquipData: this.$Yd
                });
                this.XYd?.RefreshByData(s), this.ESc?.RefreshByData(e.PluginTags)
            }
            this.GetItem(0)
                ?.SetUIActive(t), this.GetItem(2)
                ?.SetUIActive(t), this.GetItem(12)
                ?.SetUIActive(!t), this.GetItem(17)
                ?.SetUIActive(t)
        }
    }
    o0m() {
        var e = this.$Yd ? this.$Yd.GetPluginList() : [],
            t = e && e.some(e => void 0 !== e);
        if (t) {
            var i = new Map,
                r = new Map,
                s = new Map;
            for (const h of e)
                if (h) {
                    for (const m of h.GetBuffTempIdList()) m.RoleId && !HonamiStoryUtil_1.HonamiStoryUtil
                        .CheckRolePowerValid(m.RoleId, this.$Yd.GetParentRoleId()) || i.set(m.BuffId, m);
                    for (const u of h.GetMainPropList()) {
                        var o, n, a = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryProp(u);
                        a && (o = a.PropId, s.has(o) || s.set(o, u), o = s.get(o), r.has(o) ? ((n = r.get(o))
                            .PropertyNumber ??= 0, n.PropertyNumber += a.StandardProperty) : r.set(o, {
                            PropId: o,
                            PropertyNumber: a.StandardProperty
                        }))
                    }
                } e = Array.from(i.values());
            this.SkillLayout?.RefreshByData(e), this.PropertyLayout?.RefreshByData(Array.from(r.values()))
        }
        this.GetItem(5)
            ?.SetUIActive(t), this.GetItem(8)
            ?.SetUIActive(t), this.GetItem(13)
            ?.SetUIActive(!t)
    }
    RegisterCloseCallback(e) {
        this.PNo = e
    }
    ShowTips(e) {
        this.SetActive(e), this.LevelSequencePlayer.IsPlayingSequence("In") && this.LevelSequencePlayer
            .StopSequenceByKey("In"), e && this.LevelSequencePlayer.PlayOrReplaySequenceByName("In")
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var t;
        return 0 !== e.length && "SuitDesc" === e[0] && (e = Number(e[1]), e = this.XYd.GetItemByIndex(e), t =
            this.GetItem(2), this.GetScrollViewWithScrollbar(16)
            ?.StopMovement(), this.GetScrollViewWithScrollbar(16)
            ?.ScrollTo(t, !0), e) ? [e, e] : void 0
    }
}
exports.HonamiStoryRoleTipItem = HonamiStoryRoleTipItem;
//# sourceMappingURL=HonamiStoryRoleTipItem.js.map
