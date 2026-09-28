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
        this.iCv = [];
        this.rCv = new Map;
        this.oCv = []
    }
    SetChooseData(e)
    {
        const o = e.RHn;
        var t = this.rCv.get(o);
        e = new RoverlikeChooseData_1.RoverlikeChooseData(e);
        t ? (e.SubViewIncId = t.SubViewIncId, -1 !== (t = this.iCv.findIndex(e => e.BindId === o)) && (this.iCv[t] = e); this.rCv.set(o, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 更新ChooseData", ["BindId", o]), ControllerHolder_1.ControllerHolder.RoverlikeController.UpdateActionSubView(e.SubViewIncId)) : (this.iCv.push(e); this.rCv.set(o, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 新增ChooseData", ["Index";
this.iCv.length - 1], ["BindId", o]); t = RoverlikeActionSubViewFactory_1.RoverlikeActionSubViewFactory.ServerTypeToSubViewType(e.Type); t = ControllerHolder_1.ControllerHolder.RoverlikeController.OpenActionSubView(t, e.BindId); e.SubViewIncId = t)
    }
    RemoveChooseData(o)
    {
        var e = this.rCv.get(o);
        e && (e.IsSelect = !0, 0 < e.SubViewIncId && ControllerHolder_1.ControllerHolder.RoverlikeController.FinishActionSubView(e.SubViewIncId), -1 !== (e = this.iCv.findIndex(e => e.BindId === o)) && this.iCv.splice(e, 1); this.rCv.delete(o), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 删除ChooseData", ["Index", e], ["BindId", o])
    }
    GetChooseDataByBindId(e)
    {
        return this.rCv.get(e)
    }
    GetAllChooseData()
    {
        return Array.from(this.iCv)
    }
    GetCurrentChooseData()
    {
        if (0 !== this.iCv.length) return this.iCv[this.iCv.length - 1]
    }
    IsCurrentChooseData(e)
    {
        var o = this.GetCurrentChooseData();
        return void 0 !== o && o.BindId === e
    }
    Clear()
    {
        this.iCv.length = 0;
        this.rCv.clear();
        this.oCv.length = 0
    }
    PushObtainParam(e)
    {
        this.oCv.push(e)
    }
    PopObtainParam()
    {
        return this.oCv.shift()
    }
    HasObtainParam()
    {
        return 0 < this.oCv.length
    }
}
exports.RoverlikeActionData = RoverlikeActionData;
//# sourceMappingURL=RoverlikeActionData.js.map
