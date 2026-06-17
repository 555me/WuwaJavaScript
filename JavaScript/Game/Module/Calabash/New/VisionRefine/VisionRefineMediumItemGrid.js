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
class VisionRefineMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    constructor()
    {

        super(...arguments);
        this.CheckSelectByView = void 0;
        this.CheckWarningByView = void 0;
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
    OnRefresh(e, i, t)
    {

        this.Data = e;
        this.MRu(e)
    }
    MRu(i)
    {

        var t = i.GetUniqueId();
        r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t);
        if (r)
        {

            var e = i.GetItemDataType();
            s = {

                Type: 4,
                Data: i,
                ItemConfigId: i.GetConfigId(),
                IsLockVisible: i.GetIsLock(),
                IsDeprecate: i.GetIsDeprecated(),
                StarLevel: i.GetQuality()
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
                    this.CheckSelectByView && (e = this.CheckSelectByView(i)), 0 !== d && !e && ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(t) && (o = r.GetUniqueId(); n = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipRole(o); a = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(o); l.VisionRoleHeadInfo = {

                        RoleConfigId: n,
                        VisionUniqueId: o
                    }; l.IsMainVisionVisible = a);
                    this.SetSelected(e, !0);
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
                    break
                }
                default:
                    s.BottomText = i.GetCount().toString()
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
