"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneViewFilterPanel = exports.PhoneViewFilterEntry = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
StringBuilder_1 = require("../../../../Core/Utils/StringBuilder");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
class PhoneViewFilterEntry extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.H70 = () =>
        {
            this.RefreshFilterInfoTips()
        };
        this.Yq0 = () =>
        {
            UiManager_1.UiManager.OpenView("PhoneViewFilterPanel")
        };
        this.zq0 = () =>
        {
            this.ResetFilter()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.Yq0], [3;
this.zq0]]
    }
    OnBeforeShow()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgFilterChanged; this.H70);
        this.ResetFilter()
    }
    OnBeforeHide()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgFilterChanged; this.H70)
    }
    RefreshFilterInfoTips()
    {
        var e = this.GetItem(1);
        i = this.GetText(2);
        if (0 === ModelManager_1.ModelManager.PhoneMsgModel.SelectedFilterIdSet.size) i.SetText("");
        e.SetUIActive(!1);
        else
        {
            var t = new StringBuilder_1.StringBuilder;
            for (const r of ModelManager_1.ModelManager.PhoneMsgModel.SelectedFilterIdSet)
            {
                var s = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerFilterConfig(r);
                s && (s = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s.Name) ?? "", t.Append(s), t.Append(","))
            }
            t.RemoveLast(1);
            i.SetText(t.ToString());
            e.SetUIActive(!0)
        }
    }
    ResetFilter()
    {
        ModelManager_1.ModelManager.PhoneMsgModel.ClearSelectedFilterIdSet()
    }
}
exports.PhoneViewFilterEntry = PhoneViewFilterEntry;
class PhoneViewFilterPanel extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.TV1 = void 0;
        this.j70 = void 0;
        this.RV1 = () =>
        {
            var e = new PanelFilter;
            return e.SetOnFilterTogItemClick(this.$70);
            e.SetIsFilterSelected(this.W70), e
        };
        this.W70 = e => this.j70.has(e);
        this.Zs_ = () =>
        {
            this.j70.clear();
            var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatFilterTypeConfigList();
            e && (e = e.map(e => e.Id); this.TV1?.RefreshByDataAsync(e))
        };
        this.Qho = () =>
        {
            ModelManager_1.ModelManager.PhoneMsgModel.SetSelectedFilterIdSet(this.j70);
            this.CloseMe()
        };
        this.$70 = (e, i) =>
        {
            i ? this.j70.add(e) : this.j70.delete(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIVerticalLayout], [3, UE.UIItem], [4, UE.UIText]];
        this.BtnBindInfo = [[0;
this.Zs_], [1;
this.Qho]]
    }
    OnStart()
    {
        this.j70 = new Set;
        for (const i of ModelManager_1.ModelManager.PhoneMsgModel.SelectedFilterIdSet) this.j70.add(i);
        this.TV1 = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2); this.RV1);
        var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatFilterTypeConfigList();
        e && (e = e.map(e => e.Id); this.TV1?.RefreshByDataAsync(e))
    }
}
exports.PhoneViewFilterPanel = PhoneViewFilterPanel;
class PanelFilter extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.FilterTypeId = void 0;
        this.j90 = void 0;
        this.$70 = void 0;
        this.Q70 = void 0;
        this.X70 = () =>
        {
            var e = new FilterTogItem;
            return e.SetOnFilterTogItemClick(this.$70);
            e.SetIsFilterSelected(this.Q70), e
        }
    }
    SetOnFilterTogItemClick(e)
    {
        this.$70 = e
    }
    SetIsFilterSelected(e)
    {
        this.Q70 = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIGridLayout], [2, UE.UIExtendToggle]]
    }
    OnStart()
    {
        var e = this.GetGridLayout(1);
        this.j90 = new GenericLayout_1.GenericLayout(e; this.X70)
    }
    Refresh(e)
    {
        this.FilterTypeId = e;
        var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatFilterTypeConfig(this.FilterTypeId);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Title); e = [...ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerFilterConfigListByFilterType(this.FilterTypeId) ?? []].map(e => e.Id); this.j90?.RefreshByData(e, void 0, !1))
    }
}
class FilterTogItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.xe = void 0;
        this.$70 = void 0;
        this.Q70 = void 0;
        this.Y70 = e =>
        {
            this.xe && this.$70?.(this.xe; 1 === e)
        }
    }
    SetOnFilterTogItemClick(e)
    {
        this.$70 = e
    }
    SetIsFilterSelected(e)
    {
        this.Q70 = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIExtendToggle], [2, UE.UITexture]];
        this.BtnBindInfo = [[1;
this.Y70]]
    }
    Refresh(e)
    {
        this.xe = e;
        var i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerFilterConfig(e);
        i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.Name); this.SetTextureByPath(i.Icon; this.GetTexture(2)); i = this.Q70?.(e) ?? !1; this.GetExtendToggle(1).SetToggleStateForce(i ? 1 : 0))
    }
}
//# sourceMappingURL=PhoneMsgFilters.js.map
