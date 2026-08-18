"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FilterSortEntrance = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
FilterEntrance_1 = require("./Filter/View/FilterEntrance");
SortEntrance_1 = require("./Sort/View/SortEntrance");
class FilterSortEntrance extends UiPanelBase_1.UiPanelBase
{
    constructor(t, e)
    {
        super();
        this.UpdateList = e;
        this.vpt = void 0;
        this.Mpt = void 0;
        this.CreateThenShowByActor(t.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.vpt = new FilterEntrance_1.FilterEntrance(this.GetItem(0); this.UpdateList);
        this.Mpt = new SortEntrance_1.SortEntrance(this.GetItem(1); this.UpdateList)
    }
    UpdateData(t, e, ...r)
    {
        this.vpt.UpdateData(t, e, ...r);
        var i = this.vpt.GetUniqueIdByGroupId(t);
        i = (this.Mpt.SetFilterUniqueId(i); this.Mpt.UpdateData(t, e, ...r); this.Mpt.GetUniqueIdByGroupId(t));
        this.vpt.SetSortUniqueId(i)
    }
    UpdateDataWithConfig(t, e, r)
    {
        this.vpt.UpdateDataWithConfig(t, e, r);
        var i = this.vpt.GetUniqueIdByGroupId(t);
        i = (this.Mpt.SetFilterUniqueId(i); this.Mpt.UpdateDataWithConfig(t, e, r); this.Mpt.GetUniqueIdByGroupId(t));
        this.vpt.SetSortUniqueId(i)
    }
    ClearData(t)
    {
        var e = this.vpt.GetUniqueIdByGroupId(t);
        ModelManager_1.ModelManager.FilterModel.ClearData(e);
        this.Mpt.DeleteUniqueIdByGroupId(t)
    }
    GetFilterToggleItem()
    {
        return this.vpt.GetFilterToggleItem()
    }
    OnBeforeDestroy()
    {
        this.Mpt?.Destroy(), super.OnBeforeDestroy()
    }
}
exports.FilterSortEntrance = FilterSortEntrance;
//# sourceMappingURL=FilterSortEntrance.js.map
