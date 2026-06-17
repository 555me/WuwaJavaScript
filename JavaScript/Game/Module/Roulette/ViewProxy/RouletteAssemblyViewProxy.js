"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RouletteAssemblyViewProxy = void 0;
const Info_1 = require("../../../../Core/Common/Info");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
RouletteComponentAssembly_1 = require("../RouletteComponent/RouletteComponentAssembly");
class RouletteAssemblyViewProxy
{

    constructor()
    {

        this.sFm = new Map;
        this.View = void 0;
        this.OpenParam = void 0;
        this.TypeList = [];
        this.RouletteListDataMap = new Map;
        this.CurrentRouletteType = 0;
        this.AssemblyGridDataMap = new Map;
        this.CurrentRouletteListSaveData = void 0
    }
    get CurrentRouletteDataList()
    {

        return ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(this.CurrentRouletteType)
    }
    RegisterView(t)
    {

        this.View = t
    }
    async OnBeforeStartAsync()
    {

        this.TypeList = this.aFm();
        this.CurrentRouletteType = this.OpenParam.RouletteType ?? this.TypeList[0];
        this.TypeList.includes(this.CurrentRouletteType) || (this.CurrentRouletteType = this.TypeList[0]);
        for (const e of this.TypeList)
        {

            var t = new RouletteComponentAssembly_1.RouletteComponentAssembly;
            t.RegisterViewProxy(this);
            t.SetRootActor(this.View.RouletteUiItem.GetOwner(), !0);
            this.sFm.set(e, t)
        }
    }
    Start()
    {}
    BeforeShow()
    {

        this.OpenParam.SelectGridId = void 0;
        this.OpenParam.SelectGridIndex = void 0
    }
    OnRouletteTypeSwitch(t)
    {

        this.CurrentRouletteType = t;
        this.AssemblyGridDataMap = this.CurrentRouletteDataList.CreateAssemblyGridData();
        for (var [e, s] of this.sFm.entries()) e !== this.CurrentRouletteType && s.DeactivateGridToggleChangeEvent();
        this.CurrentRouletteListSaveData = this.CurrentRouletteDataList.GetRouletteListSaveData()
    }
    GetRouletteComponent()
    {

        return this.sFm.get(this.CurrentRouletteType)
    }
    GetRouletteDataMap()
    {

        return this.CurrentRouletteDataList.GetRouletteDataMap()
    }
    GetRouletteGridId(t, e)
    {

        return this.CurrentRouletteDataList.GetRouletteGridId(t, e, !1)
    }
    Destroy()
    {

        for (const t of this.sFm.values()) t.Destroy();
        this.sFm.clear()
    }
    CanOpenView()
    {

        return 0 < this.aFm().length
    }
    aFm()
    {

        var t, e, s;
        o = [];
        for ([t, e] of ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.entries()) e.IsRouletteOpen() && (!(s = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreRouletteTypeById(t)).ShowInPad && 1 === Info_1.Info.OperationType || o.push(
        {

            Type: t,
            SortId: s.SortId
        }));
        return o.sort((t, e) => t.SortId - e.SortId), o.map(t => t.Type)
    }
}
exports.RouletteAssemblyViewProxy = RouletteAssemblyViewProxy;
//# sourceMappingURL=RouletteAssemblyViewProxy.js.map
