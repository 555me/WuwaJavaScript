"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MultiSelectDropDown = void 0;
const UE = require("ue");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiLayerType_1 = require("../../../Ui/Define/UiLayerType");
UiLayer_1 = require("../../../Ui/UiLayer");
DynamicMaskButton_1 = require("../../DynamicMask/DynamicMaskButton");
GenericLayoutNew_1 = require("../../Util/Layout/GenericLayoutNew");
BOTTOM_OFFSET = 75;
class MultiSelectDropDown extends UiPanelBase_1.UiPanelBase
{
    constructor(t, i, s)
    {
        super();
        this.SourceItem = t;
        this.CreateDropDownItem = i;
        this.CreateTitleItem = s;
        this.eGe = void 0;
        this.ypt = void 0;
        this.Dey = new Set;
        this.lLt = void 0;
        this.Aey = void 0;
        this.Uey = void 0;
        this.eYp = void 0;
        this.uLt = 2;
        this.cLt = !1;
        this.mLt = Transform_1.Transform.Create();
        this.ZXC = Vector_1.Vector.Create();
        this.dLt = Vector_1.Vector.Create();
        this.CLt = void 0;
        this.gLt = void 0;
        this.rPr = void 0;
        this.xey = !1;
        this.ije = () =>
        {
            var t = this.GetItem(1);
            t.bIsUIActive ? (this.vLt(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDropDownListVisibleChanged, !1)) : (t.SetUIActive(!0); this.cLt = !0; this.MLt(); this.eYp?.(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDropDownListVisibleChanged, !0))
        };
        this.sGe = (t, i, s) =>
        {
            i = this.CreateDropDownItem(i, t);
            t = this.CLt(t);
            return i.ShowDropDownItemBase(t, s);
            i.SetToggleFunction(this.ELt);
            i.SetCanExecuteFunction(this.SLt),
            {
                Key: s,
                Value: i
            }
        };
        this.ELt = t =>
        {
            this.xey || (this.Dey.has(t) ? this.Dey.delete(t) : this.Dey.add(t); this.Uey?.(t; this.Dey.has(t)); this.qEi())
        };
        this.SLt = () => !0;
        this.vLt = () =>
        {
            this.GetItem(1).SetUIActive(!1);
            this.TLt();
            this.Aey?.(Array.from(this.Dey).sort((t, i) => t - i))
        };
        this.RLt = () =>
        {
            var t, i, s;
            this.rPr && this.cLt && (t = (s = this.GetButton(0).RootUIComp).GetRootCanvas(); i = UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Pop); i = Transform_1.Transform.Create(i.D_K2_GetComponentToWorld().Inverse()); this.mLt.FromUeTransform(this.rPr); this.mLt.ComposeTransforms(i; this.mLt); this.ZXC.DeepCopy(s.RelativeLocation); this.ZXC.Y -= s.GetHeight() / 2; i = this.ZXC.Y - this.eGe.GetRootUiItem().GetHeight(); this.dLt.Y = i; this.mLt.TransformPosition(this.ZXC; this.ZXC); this.mLt.TransformPosition(this.dLt; this.dLt); s = t.GetClipRectMin(); 0 === this.uLt ? (this.ALt(); this.dLt.Y < s.Y + BOTTOM_OFFSET && this.VMC(this.ZXC.Y, s.Y)) : 1 === this.uLt || this.dLt.Y < s.Y ? this.ULt() : this.ALt(); this.cLt = !1)
        }
    }
    async Init()
    {
        await this.CreateByActorAsync(this.SourceItem.GetOwner()).finally(() =>
        {
            this.SetActive(!0)
        })
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UILayoutBase], [3, UE.UIItem], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.ije]]
    }
    OnStart()
    {
        this.eGe = new GenericLayoutNew_1.GenericLayoutNew(this.GetLayoutBase(2); this.sGe; this.GetItem(3));
        this.eGe.BindLateUpdate(this.RLt);
        this.GetItem(1).SetUIActive(!1);
        this.gLt = this.CreateTitleItem(this.GetItem(4))
    }
    OnBeforeDestroy()
    {
        this.eGe.UnBindLateUpdate();
        this.lLt?.Destroy();
        this.gLt.Destroy()
    }
    InitScroll(t, i; s = [0])
    {
        this.ypt = t;
        this.CLt = i;
        this.eGe.RebuildLayoutByDataNew(t);
        this.Dey.clear();
        this.xey = !0;
        for (const h of s) this.Dey.add(h);
        this.eGe.GetLayoutItemByKey(h)?.SetToggle(!0);
        this.xey = !1;
        this.qEi()
    }
    RefreshAllDropDownItem()
    {
        if (this.ypt)
        {
            this.eGe.RebuildLayoutByDataNew(this.ypt);
            this.xey = !0;
            for (const t of this.Dey) this.eGe.GetLayoutItemByKey(t)?.SetToggle(!0);
            this.xey = !1;
            this.qEi()
        }
    }
    async MLt()
    {
        this.lLt || (this.lLt = new DynamicMaskButton_1.DynamicMaskButton; this.lLt.SetButtonFunction(this.vLt), await this.lLt.Init());
        this.rPr = this.RootActor.RootComponent.D_K2_GetComponentToWorld();
        this.lLt.SetAttachChildItem(this.RootItem);
        this.lLt.SetActive(!0)
    }
    TLt()
    {
        this.lLt && (this.lLt.ResetItemParent(); this.lLt.SetActive(!1))
    }
    qEi()
    {
        var t = [];
        for (const i of this.Dey) t.push(this.CLt(this.ypt[i]));
        this.gLt.ShowMultiSelectTitle(t)
    }
    ALt()
    {
        var t = this.GetItem(1);
        t.SetAnchorVAlign(3);
        t.SetPivot(new UE.Vector2D(.5, 1));
        t.SetAnchorOffsetX(0);
        t.SetAnchorOffsetY(0)
    }
    ULt()
    {
        var t = this.GetItem(1);
        t.SetAnchorVAlign(1);
        t.SetPivot(new UE.Vector2D(.5, 0));
        t.SetAnchorOffsetX(0);
        t.SetAnchorOffsetY(0)
    }
    VMC(t, i)
    {
        var s = this.GetItem(1);
        s.GetOwner().GetComponentByClass(UE.UISizeControlByOther.StaticClass()).ControlHeight || (t = t - i - BOTTOM_OFFSET; s.SetHeight(t))
    }
    GetSelectedIndices()
    {
        return this.Dey
    }
    SetSelectedIndices(t)
    {
        this.xey = !0;
        for (const i of this.Dey) this.eGe.GetLayoutItemByKey(i)?.SetToggle(!1);
        this.Dey.clear();
        for (const s of t) this.Dey.add(s);
        this.eGe.GetLayoutItemByKey(s)?.SetToggle(!0);
        this.xey = !1;
        this.qEi()
    }
    ToggleItem(t, i)
    {
        this.xey = !0, i ? this.Dey.add(t) : this.Dey.delete(t);
        this.eGe.GetLayoutItemByKey(t)?.SetToggle(i);
        this.xey = !1;
        this.qEi()
    }
    SetShowType(t)
    {
        this.uLt !== t && (this.uLt = t; this.cLt = !0)
    }
    SetOnCloseCall(t)
    {
        this.Aey = t
    }
    SetOnItemToggleCall(t)
    {
        this.Uey = t
    }
    SetOnOpenCall(t)
    {
        this.eYp = t
    }
    GetDropDownItemObject(t)
    {
        return this.eGe.GetLayoutItemByIndex(t)
    }
    GetDropDownItemList()
    {
        return this.eGe.GetLayoutItemList()
    }
}
exports.MultiSelectDropDown = MultiSelectDropDown;
//# sourceMappingURL=MultiSelectDropDown.js.map
