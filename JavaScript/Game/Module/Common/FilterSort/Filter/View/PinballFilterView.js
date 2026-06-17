"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballFilterView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
GenericLayoutNew_1 = require("../../../../Util/Layout/GenericLayoutNew");
GenericScrollView_1 = require("../../../../Util/ScrollView/GenericScrollView");
class PinballFilterView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.Scroll = void 0;
        this.C0t = void 0;
        this.Z9e = () =>
        {

            for (const t of this.Scroll.GetScrollItemList()) t.ResetTempFilterDataMap(), t.RefreshGroupItem()
        };
        this.xDt = () =>
        {

            var t, i;
            e = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
            for ([t, i] of this.Scroll.GetScrollItemMap())
            {

                var s = i.GetTempFilterDataMap();
                e.SetSelectRuleData(t, s)
            }
            this.C0t.ConfirmFunction?.();
            this.CloseMe()
        };
        this.wDt = (t, i, e) =>
        {

            i = new PinballFilterGroup(i);
            i.ShowTemp(t; this.C0t.UniqueId);
            t = i.GetFilterType();
            return {

                Key: t,
                Value: i
            }
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIText]];
        this.BtnBindInfo = [[0;
this.Z9e], [1;
this.xDt]]
    }
    OnBeforeCreate()
    {

        this.C0t = this.OpenParam
    }
    OnStart()
    {

        this.UDt()
    }
    OnBeforeDestroy()
    {

        this.Scroll.ClearChildren()
    }
    UDt()
    {

        this.Scroll = new GenericScrollView_1.GenericScrollView(this.GetScrollViewWithScrollbar(2); this.wDt; this.GetItem(3));
        var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
        t = ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(t.ConfigId);
        this.Scroll.RefreshByData(t.RuleList)
    }
}
exports.PinballFilterView = PinballFilterView;
class PinballFilterGroup extends UiPanelBase_1.UiPanelBase
{

    constructor(t)
    {

        super();
        this.pDt = 0;
        this.vDt = 2;
        this.MDt = void 0;
        this.j5e = void 0;
        this.Mne = 0;
        this.wTt = 0;
        this.Layout = void 0;
        this.CurrentSelectedDataMap = void 0;
        this.SDt = void 0;
        this.IDt = (t, i, e) =>
        {

            var i = new PinballFilterItem(i);
            s = (i.SetToggleFunction(this.TDt); this.MDt.has(t.FilterId));
            return i.ShowTemp(t, s),
            {

                Key: t,
                Value: i
            }
        };
        this.TDt = (t, i, e) =>
        {

            1 === t ? this.MDt.set(i, e) : this.MDt.delete(i);
            this.j5e?.(t, i, e)
        };
        this.CreateThenShowByActor(t.GetOwner())
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UILayoutBase], [2, UE.UIItem]]
    }
    OnStart()
    {

        this.Layout = new GenericLayoutNew_1.GenericLayoutNew(this.GetLayoutBase(1); this.IDt; this.GetItem(2))
    }
    OnBeforeDestroy()
    {}
    SetToggleFunction(t)
    {

        this.j5e = t
    }
    mDt()
    {

        var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.wTt);
        this.Mne = t.ConfigId
    }
    qCm()
    {

        this.SDt = ModelManager_1.ModelManager.FilterModel.GetFilterItemDataList(this.pDt; this.Mne)
    }
    LDt()
    {

        var t = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(this.pDt);
        this.vDt = t.FilterType
    }
    DDt()
    {

        this.MDt = new Map;
        var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.wTt).GetSelectRuleDataById(this.vDt);
        if (t)
            for (var [i, e] of t) this.MDt.set(i, e)
    }
    AddCurrentSelectedFilterData()
    {

        this.SDt.forEach(t =>
        {

            var t = t.FilterId;
            i = this.CurrentSelectedDataMap?.get(t);
            i && this.MDt.set(t, i)
        })
    }
    RDt()
    {

        var t = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(this.pDt);
        this.GetText(0).ShowTextNew(t.Title)
    }
    UDt()
    {

        this.Layout.RebuildLayoutByDataNew(this.SDt)
    }
    SetSelectedDataMap(t)
    {

        this.CurrentSelectedDataMap = t
    }
    InitFilterSetData()
    {

        this.DDt();
        this.AddCurrentSelectedFilterData()
    }
    ShowTemp(t, i)
    {

        this.pDt = t;
        this.wTt = i;
        this.mDt();
        this.qCm();
        this.LDt();
        this.InitFilterSetData();
        this.RDt();
        this.UDt()
    }
    RefreshGroupItem()
    {

        var t, i;
        for ([t, i] of this.Layout.GetLayoutItemMap())
        {

            var e = t;
            i.SetToggleState(this.MDt.has(e.FilterId))
        }
    }
    GetTempFilterDataMap()
    {

        return this.MDt
    }
    ResetTempFilterDataMap()
    {

        this.MDt.clear()
    }
    GetFilterType()
    {

        return this.vDt
    }
}
class PinballFilterItem extends UiPanelBase_1.UiPanelBase
{

    constructor(t)
    {

        super();
        this.Pe = void 0;
        this.j5e = void 0;
        this.xbt = void 0;
        this.gDt = t =>
        {

            this.j5e?.(t; this.Pe.FilterId; this.Pe.Content)
        };
        this.CreateThenShowByActor(t.GetOwner())
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIExtendToggle], [2, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.gDt]]
    }
    fDt()
    {

        var t = this.Pe.Content;
        this.GetText(0).SetText(t)
    }
    Ost()
    {

        var t = this.Pe?.GetIconPath();
        this.xbt = new PinballFilterIconView;
        this.xbt.CreateThenShowByActor(this.GetItem(2).GetOwner()), t ? (this.xbt?.SetIcon(!0, t); this.xbt?.SetBgChangeColor(!1)) : (this.xbt?.SetIcon(!1); this.xbt?.SetBgChangeColor(!0, UE.Color.FromHex(this.Pe.ChangeColor)))
    }
    SetToggleFunction(t)
    {

        this.j5e = t
    }
    SetToggleState(t)
    {

        t = t ? 1 : 0;
        this.GetExtendToggle(1).SetToggleState(t, !1)
    }
    ShowTemp(t, i)
    {

        this.Pe = t;
        this.fDt();
        this.Ost();
        this.SetToggleState(i)
    }
}
class PinballFilterIconView extends UiPanelBase_1.UiPanelBase
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UITexture]]
    }
    SetIcon(t, i)
    {

        this.GetTexture(1)?.SetUIActive(t), i && this.TrySetTextureByPath(i; this.GetTexture(1))
    }
    SetBgChangeColor(t, i)
    {

        this.GetSprite(0)?.SetChangeColor(t, i)
    }
}
//# sourceMappingURL=PinballFilterView.js.map
