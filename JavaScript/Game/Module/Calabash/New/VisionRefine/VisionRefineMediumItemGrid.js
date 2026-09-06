"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionRefineMediumItemGrid = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
PhantomStackUtil_1 = require("../../../Inventory/PhantomStackUtil");
class VisionRefineMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.CheckSelectByView = void 0;
        this.CheckFocusByView = void 0;
        this.CheckWarningByView = void 0;
        this.GetSelectedCountByView = void 0;
        this.GetRefineType = void 0;
        this.ZBt = () =>
        {
            var e = this.fGt;
            e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSelectItemAdd; e.GetConfigId(); e.GetUniqueId())
        }
    }
    OnStart()
    {
        super.OnStart();
        this.GetItemGridExtendToggle().FocusListenerDelegate.Bind(this.ZBt)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.GetItemGridExtendToggle().FocusListenerDelegate.Unbind()
    }
    OnRefresh(e, t, i)
    {
        this.Data = e;
        this.MRu(e)
    }
    MRu(t)
    {
        var i = t.GetUniqueId();
        r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i);
        if (r)
        {
            var e = t.GetItemDataType();
            s = {
                Type: 4,
                Data: t,
                ItemConfigId: t.GetConfigId(),
                IsLockVisible: t.GetIsLock(),
                IsDeprecate: t.GetIsDeprecated(),
                StarLevel: t.GetQuality()
            };
            switch (e)
            {
                case 3:
                {
                    var o, n, a;
                    l = s;
                    d = this.GetRefineType?.() ?? 0;
                    l.ItemConfigId = r.GetConfigId(!0);
                    l.QualityId = r.GetQuality();
                    l.Level = r.GetCost();
                    l.IsLevelTextUseChangeColor = !0;
                    l.BottomTextId = "VisionLevel";
                    l.BottomTextParameter = [r.GetPhantomLevel()];
                    l.VisionFetterGroupId = r.GetFetterGroupId();
                    l.IsOmitBottomText = !0;
                    l.IsDisable = !r.GetVisionIfCanRefine(d);
                    let e = !1;
                    this.CheckSelectByView && (e = this.CheckSelectByView(t)), 0 !== d && !e && ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(i) && (o = r.GetUniqueId(); n = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipRole(o); a = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(o); l.VisionRoleHeadInfo = {
                        RoleConfigId: n,
                        VisionUniqueId: o
                    }; l.IsMainVisionVisible = a);
                    this.SetSelected(this.CheckFocusByView?.(t) ?? e, !0);
                    var h = e && r.GetVisionIfCanRefine(d);
                    switch (d)
                    {
                        case 0:
                        {
                            let e = !(l.ReduceButtonInfo = {
                                IsVisible: h
                            });
                            this.CheckWarningByView && (e = this.CheckWarningByView(this.fGt));
                            l.IsWarning = e;
                            l.IsGreenSelected = !1;
                            break
                        }
                        case 1:
                            l.ReduceButtonInfo = {
                                IsVisible: !1
                            };
                            l.IsWarning = !1;
                            l.IsGreenSelected = h
                    }
                    l.StackDisplayInfo = {
                        StackCount: t.GetStackCount(),
                        SelectedCount: this.GetSelectedCountByView?.(t) ?? 0,
                        AlwaysShowSelected: !1,
                        CanStack: PhantomStackUtil_1.PhantomStackUtil.CanStackWithSameSpec(r)
                    };
                    break
                }
                default:
                    s.BottomText = t.GetCount().toString()
            }
            this.Apply(s)
        }
    }
    RefreshByView(e)
    {
        this.MRu(e)
    }
    get fGt()
    {
        return this.Data
    }
}
exports.VisionRefineMediumItemGrid = VisionRefineMediumItemGrid;
//# sourceMappingURL=VisionRefineMediumItemGrid.js.map
