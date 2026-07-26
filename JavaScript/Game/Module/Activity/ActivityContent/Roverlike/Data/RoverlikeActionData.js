"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeActionData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
RoverlikeActionSubViewFactory_1 = require("../View/Action/RoverlikeActionSubViewFactory");
RoverlikeChooseData_1 = require("./RoverlikeChooseData");
class RoverlikeActionData
{
    constructor()
    {
        this.scv = [];
        this.acv = new Map;
        this.hcv = []
    }
    SetChooseData(e)
    {
        const o = e.RHn;
        var t = this.acv.get(o);
        e = new RoverlikeChooseData_1.RoverlikeChooseData(e);
        t ? (e.SubViewIncId = t.SubViewIncId, -1 !== (t = this.scv.findIndex(e => e.BindId === o)) && (this.scv[t] = e); this.acv.set(o, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 更新ChooseData", ["BindId", o]), ControllerHolder_1.ControllerHolder.RoverlikeController.UpdateActionSubView(e.SubViewIncId)) : (this.scv.push(e); this.acv.set(o, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 新增ChooseData", ["Index";
this.scv.length - 1], ["BindId", o]); t = RoverlikeActionSubViewFactory_1.RoverlikeActionSubViewFactory.ServerTypeToSubViewType(e.Type); t = ControllerHolder_1.ControllerHolder.RoverlikeController.OpenActionSubView(t, e.BindId); e.SubViewIncId = t)
    }
    RemoveChooseData(o)
    {
        var e = this.acv.get(o);
        e && (e.IsSelect = !0, 0 < e.SubViewIncId && ControllerHolder_1.ControllerHolder.RoverlikeController.FinishActionSubView(e.SubViewIncId), -1 !== (e = this.scv.findIndex(e => e.BindId === o)) && this.scv.splice(e, 1); this.acv.delete(o), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 删除ChooseData", ["Index", e], ["BindId", o])
    }
    GetChooseDataByBindId(e)
    {
        return this.acv.get(e)
    }
    GetAllChooseData()
    {
        return Array.from(this.scv)
    }
    GetCurrentChooseData()
    {
        if (0 !== this.scv.length) return this.scv[this.scv.length - 1]
    }
    IsCurrentChooseData(e)
    {
        var o = this.GetCurrentChooseData();
        return void 0 !== o && o.BindId === e
    }
    Clear()
    {
        this.scv.length = 0;
        this.acv.clear();
        this.hcv.length = 0
    }
    PushObtainParam(e)
    {
        this.hcv.push(e)
    }
    PopObtainParam()
    {
        return this.hcv.shift()
    }
    HasObtainParam()
    {
        return 0 < this.hcv.length
    }
}
exports.RoverlikeActionData = RoverlikeActionData;
//# sourceMappingURL=RoverlikeActionData.js.map
