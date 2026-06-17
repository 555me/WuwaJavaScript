"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TuningStandGridItem = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
GridProxyAbstract_1 = require("../../../Module/Util/Grid/GridProxyAbstract");
TuningStandDefine_1 = require("../TuningStandDefine");
TuningStandGridEndItem_1 = require("./TuningStandGridEndItem");
TuningStandGridNumItem_1 = require("./TuningStandGridNumItem");
TuningStandGridStartItem_1 = require("./TuningStandGridStartItem");
class TuningStandGridItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.Grid = void 0;
        this.TimeHandle = void 0
    }
    Refresh(t, i, e)
    {

        (this.Data = t).GridType !== IAction_1.ETuningStandGridType.Empty && this.Grid && (this.Grid.SetUiActive(!1); this.eRu(); this.PlayShowAnim())
    }
    async CreateGrid()
    {

        var t = this.Data;
        let i = "";
        switch (t.GridMainType)
        {

            case 3:
                i = "UiItem_DigitalMazeLatticeEnd";
                this.Grid = new TuningStandGridEndItem_1.TuningStandGridEndItem(t);
                break;
            case 1:
                i = "UiItem_DigitalMazeLatticeStart";
                this.Grid = new TuningStandGridStartItem_1.TuningStandGridStartItem(t);
                break;
            case 2:
                i = "UiItem_DigitalMazeLattice";
                this.Grid = new TuningStandGridNumItem_1.TuningStandGridNumItem(t);
                break;
            default:
                return
        }
        await this.Grid.CreateThenShowByResourceIdAsync(i; this.GetRootItem());
        this.Grid.SetUiActive(!1)
    }
    RefreshGrid()
    {

        this.Data.GridType !== IAction_1.ETuningStandGridType.Empty && this.Grid.OnRefreshGrid()
    }
    GetGrid()
    {

        return this.Grid
    }
    eRu()
    {

        this.Data.GridType !== IAction_1.ETuningStandGridType.Empty && this.Grid.ResetGrid(this.Data)
    }
    PlayShowAnim()
    {

        if (this.Data.GridType !== IAction_1.ETuningStandGridType.Empty)
        {

            this.TimeHandle && (TimerSystem_1.TimerSystem.Has(this.TimeHandle) && TimerSystem_1.TimerSystem.Remove(this.TimeHandle); this.TimeHandle = void 0);
            const e = this.Data.GetCenterDistance();
            if (0 === e) this.Grid.SetUiActive(!0);
            this.Grid.PlayInAnim(0);
            else
            {

                let i = 0;
                for (let t = 1; t <= e; t++) i += TuningStandDefine_1.ANIM_IN_TIME / t;
                this.TimeHandle = TimerSystem_1.TimerSystem.Delay(() =>
                {

                    this.Grid.SetUiActive(!0);
                    this.Grid.PlayInAnim(e)
                }, i / 2)
            }
        }
    }
    OnLinkMiss(t)
    {

        this.Data.GridType !== IAction_1.ETuningStandGridType.Empty && this.Grid.OnLinkMiss(t)
    }
    StartRevolving()
    {

        this.Data.GridType !== IAction_1.ETuningStandGridType.Empty && this.Grid.StartRevolving()
    }
}
exports.TuningStandGridItem = TuningStandGridItem;
//# sourceMappingURL=TuningStandGridItem.js.map
