"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneViewFilterPanel = exports.PhoneViewFilterEntry = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringBuilder_1 = require("../../../../Core/Utils/StringBuilder"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class PhoneViewFilterEntry extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.t70 = () => {
            this.RefreshFilterInfoTips()
        }, this.gq0 = () => {
            UiManager_1.UiManager.OpenView("PhoneViewFilterPanel")
        }, this.fq0 = () => {
            this.ResetFilter()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.gq0],
            [3, this.fq0]
        ]
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgFilterChanged, this.t70), this
            .ResetFilter()
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgFilterChanged, this.t70)
    }
    RefreshFilterInfoTips() {
        var e = this.GetItem(1),
            i = this.GetText(2);
        if (0 === ModelManager_1.ModelManager.PhoneMsgModel.SelectedFilterIdSet.size) i.SetText(""), e
            .SetUIActive(!1);
        else {
            var t = new StringBuilder_1.StringBuilder;
            for (const r of ModelManager_1.ModelManager.PhoneMsgModel.SelectedFilterIdSet) {
                var s = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerFilterConfig(r);
                s && (s = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s.Name) ?? "", t.Append(s), t
                    .Append(","))
            }
            t.RemoveLast(1), i.SetText(t.ToString()), e.SetUIActive(!0)
        }
    }
    ResetFilter() {
        ModelManager_1.ModelManager.PhoneMsgModel.ClearSelectedFilterIdSet()
    }
}
exports.PhoneViewFilterEntry = PhoneViewFilterEntry;
class PhoneViewFilterPanel extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.TV1 = void 0, this.i70 = void 0, this.RV1 = () => {
            var e = new PanelFilter;
            return e.SetOnFilterTogItemClick(this.r70), e.SetIsFilterSelected(this.o70), e
        }, this.o70 = e => this.i70.has(e), this.Zs_ = () => {
            this.i70.clear();
            var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatFilterTypeConfigList();
            e && (e = e.map(e => e.Id), this.TV1?.RefreshByDataAsync(e))
        }, this.Qho = () => {
            ModelManager_1.ModelManager.PhoneMsgModel.SetSelectedFilterIdSet(this.i70), this.CloseMe()
        }, this.r70 = (e, i) => {
            i ? this.i70.add(e) : this.i70.delete(e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Zs_],
            [1, this.Qho]
        ]
    }
    OnStart() {
        this.i70 = new Set;
        for (const i of ModelManager_1.ModelManager.PhoneMsgModel.SelectedFilterIdSet) this.i70.add(i);
        this.TV1 = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.RV1);
        var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatFilterTypeConfigList();
        e && (e = e.map(e => e.Id), this.TV1?.RefreshByDataAsync(e))
    }
}
exports.PhoneViewFilterPanel = PhoneViewFilterPanel;
class PanelFilter extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.FilterTypeId = void 0, this.t90 = void 0, this.i90 = void 0, this
            .FilterTogItemIdList = [], this.r70 = void 0, this.s70 = void 0, this.a70 = () => {
                var e = new FilterTogItem;
                return e.SetOnFilterTogItemClick(this.r70), e.SetIsFilterSelected(this.s70), e
            }
    }
    SetOnFilterTogItemClick(e) {
        this.r70 = e
    }
    SetIsFilterSelected(e) {
        this.s70 = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIGridLayout],
            [2, UE.UIExtendToggle],
            [3, UE.UIGridLayout],
            [4, UE.UIExtendToggle]
        ]
    }
    OnStart() {
        var e = this.GetGridLayout(1),
            i = this.GetGridLayout(3);
        this.t90 = new GenericLayout_1.GenericLayout(e, this.a70), this.i90 = new GenericLayout_1.GenericLayout(
            i, this.a70)
    }
    Refresh(e) {
        this.FilterTypeId = e;
        var i, t, e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatFilterTypeConfig(this.FilterTypeId);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Title), e = e.TogItemSize, t = this
            .GetGridLayout(1), i = this.GetGridLayout(3), 0 === e ? (t.RootUIComp.SetUIActive(!0), i
                .RootUIComp.SetUIActive(!1)) : (t.RootUIComp.SetUIActive(!1), i.RootUIComp.SetUIActive(!0)),
            t = [...ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerFilterConfigListByFilterType(
                this.FilterTypeId) ?? []].map(e => e.Id), (0 === e ? this.t90 : this.i90)
            ?.RefreshByData(t, void 0, !1))
    }
}
class FilterTogItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.xe = void 0, this.r70 = void 0, this.s70 = void 0, this.h70 = e => {
            this.xe && this.r70?.(this.xe, 1 === e)
        }
    }
    SetOnFilterTogItemClick(e) {
        this.r70 = e
    }
    SetIsFilterSelected(e) {
        this.s70 = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIExtendToggle],
            [2, UE.UITexture]
        ], this.BtnBindInfo = [
            [1, this.h70]
        ]
    }
    Refresh(e) {
        this.xe = e;
        var i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerFilterConfig(e);
        i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.Name), this.SetTextureByPath(i.Icon, this
                .GetTexture(2)), i = this.s70?.(e) ?? !1, this.GetExtendToggle(1)
            .SetToggleStateForce(i ? 1 : 0))
    }
}
//# sourceMappingURL=PhoneMsgFilters.js.map
