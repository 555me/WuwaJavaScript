"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPnlBagView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
DangoBrawlBackpackItemData_1 = require("../../Datas/DangoBrawlBackpackItemData");
DangoBrawlBenchItemData_1 = require("../../Datas/DangoBrawlBenchItemData");
InteractionStateDefine_1 = require("../../Interaction/InteractionStateDefine");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlViewItemBase_1 = require("./DangoBrawlViewItemBase");
class DangoBrawlPnlBagView extends DangoBrawlViewItemBase_1.DangoBrawlViewItemBase
{
    constructor()
    {
        super(...arguments);
        this.YeM = e =>
        {
            this.P1M()
        };
        this.ZsM = (e, t) =>
        {
            this.P1M()
        }
    }
    get b1M()
    {
        return this.ItemData instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? this.ItemData : void 0
    }
    get D1M()
    {
        return this.ItemData instanceof DangoBrawlBenchItemData_1.DangoBrawlBenchItemData ? this.ItemData : void 0
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([10, UE.UITexture]);
        this.ComponentRegisterInfos.push([11, UE.UITexture]);
        this.ComponentRegisterInfos.push([9, UE.UIItem]);
        this.ComponentRegisterInfos.push([12, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.k1M(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.ZsM)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.ZsM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM)
    }
    GetBoundRotate()
    {
        return this.b1M?.MyRotation ?? this.D1M?.MyRotation ?? DangoBrawlDefine_1.EDangoBrawlRotate.Direction0
    }
    RefreshView()
    {
        super.RefreshView();
        this.RefreshRotation(this.GetBoundRotate());
        this.ShouldLayoutInGrid() && this.F1M();
        this.P1M()
    }
    CollectIconTextures(e)
    {
        super.CollectIconTextures(e);
        var t = this.GetTexture(11);
        a = this.GetTexture(10);
        t && e.push(t), a && e.push(a)
    }
    RefreshRotation(e)
    {
        this.RefreshPosFromRotate(e)
    }
    k1M()
    {
        var e = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(this.ItemData.MyConfigId; this.GetBoundRotate()),
            {
                RowSize: e,
                ColSize: t
            } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(e);
        this.GetItem(12)?.SetRelativeScale3D(new UE.Vector(t * DangoBrawlDefine_1.DangoBrawlConst.FxScalePerCell, e * DangoBrawlDefine_1.DangoBrawlConst.FxScalePerCell, 1))
    }
    F1M()
    {
        var e;
        this.b1M && this.RootItem?.IsValid() && (e = this.b1M.MyLeftTopPos; this.RootItem.SetUIRelativeLocation(new UE.Vector(e.ColIndex * this.GridSize, -e.RowIndex * this.GridSize, 0)))
    }
    P1M()
    {
        this.GetItem(9)?.SetUIActive(this.Touch?.GetInputPlatform() === DangoBrawlDefine_1.EInputPlatform.Mobile && (this.Fsm?.CheckIsInState(this.Uid, InteractionStateDefine_1.EInteractionState.Holding) ?? !1) && (this.Operations?.CanExecute(DangoBrawlDefine_1.EDangoBrawlOptionType.Confim) ?? !1))
    }
    PlayLayerModeSequence(e)
    {}
    OnPointerEnter(e)
    {
        this.Touch?.GetInputPlatform() === DangoBrawlDefine_1.EInputPlatform.Mobile || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockHoverEffect() || super.OnPointerEnter(e)
    }
    OnPointerExit(e)
    {
        super.OnPointerExit(e)
    }
    OnDragSourceBegin()
    {
        super.OnDragSourceBegin();
        this.P1M()
    }
    OnDragSourceEnd()
    {
        super.OnDragSourceEnd();
        this.P1M()
    }
}
exports.DangoBrawlPnlBagView = DangoBrawlPnlBagView;
//# sourceMappingURL=DangoBrawlPnlBagView.js.map
