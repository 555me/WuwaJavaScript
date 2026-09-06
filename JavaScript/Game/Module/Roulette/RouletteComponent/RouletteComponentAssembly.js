"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RouletteComponentAssembly = void 0;
const RouletteGridForbiddenSettings_1 = require("../RouletteGrid/RouletteGridForbiddenSettings");
RouletteComponent_1 = require("./RouletteComponent");
class RouletteComponentAssembly extends RouletteComponent_1.RouletteComponentBase
{
    constructor()
    {
        super(...arguments);
        this.ViewProxy = void 0
    }
    RegisterViewProxy(t)
    {
        this.ViewProxy = t
    }
    IsCurrentEquippedId(t)
    {
        return !1
    }
    GamepadReturnEmptyGrid()
    {
        this.IsEmptyChoose = !1
    }
    JudgeGridStateByData(t, e)
    {
        return void 0 !== t && 0 !== t ? void 0 !== (e = RouletteGridForbiddenSettings_1.RouletteGridForbiddenSettings.CheckGridSpecialState(0, e, t)) ? e : 1 : 2
    }
    SetCurrentToggleState(t)
    {
        this.GetCurrentGrid()?.SetGridToggleNavigation(t)
    }
    InitGridEvent(t)
    {
        super.InitGridEvent(t);
        t.SetGridToggleChangeEvent()
    }
    GridDataDecorator(t)
    {
        return t.State = this.JudgeGridStateByData(t.Id, t.GridType);
        t.ShowIndex = !0;
        t.ShowRedDot = !1, t
    }
    GetRouletteInfoMap()
    {
        return this.ViewProxy.GetRouletteDataMap()
    }
    GetGridId(t, e)
    {
        return this.ViewProxy.GetRouletteGridId(t, e)
    }
    GetGridByValidId(t)
    {
        if (0 !== t && void 0 !== t)
            for (const e of this.RouletteGridList)
                if (e.Data.Id === t) return e
    }
    GetGridByType(t)
    {
        for (const e of this.RouletteGridList)
            if (e.Data.GridType === t) return e
    }
    SetCurrentGridByData(t)
    {
        this.CurrentGridIndex = t.GridIndex;
        this.RefreshRouletteComponent()
    }
    RefreshCurrentGridData(t)
    {
        this.GridDataDecorator(t);
        this.GetCurrentGrid()?.RefreshGrid(t);
        this.RefreshRouletteComponent()
    }
    DeactivateGridToggleChangeEvent()
    {
        for (const t of this.RouletteGridList) t.RemoveGridToggleChangeEvent()
    }
    GetGridByIndex(t)
    {
        if (!(t < 0 || t >= this.RouletteGridList.length)) return this.RouletteGridList[t]
    }
}
exports.RouletteComponentAssembly = RouletteComponentAssembly;
//# sourceMappingURL=RouletteComponentAssembly.js.map
