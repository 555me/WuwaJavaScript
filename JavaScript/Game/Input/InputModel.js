"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputModel = exports.INPUT_COMMAND_TRANSFORM_DT_PATH = void 0;
const ModelBase_1 = require("../../Core/Framework/ModelBase"),
    DataTableUtil_1 = require("../../Core/Utils/DataTableUtil"),
    Switcher_1 = require("../Utils/Switcher"),
    NormalWorldInputData_1 = require("./BattleInputData/NormalWorldInputData"),
    NormalWorldMotorInputData_1 = require("./BattleInputData/NormalWorldMotorInputData"),
    SpringManorInputData_1 = require("./BattleInputData/SpringManorInputData"),
    SurvivorsRogueInputData_1 = require("./BattleInputData/SurvivorsRogueInputData"),
    TrapDefenseInputData_1 = require("./BattleInputData/TrapDefenseInputData"),
    InputLayer_1 = require("./InputLayer");
exports.INPUT_COMMAND_TRANSFORM_DT_PATH = "/Game/Aki/Data/Fight/DT_InputCommandTransform.DT_InputCommandTransform";
class InputModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.jMe = new Map([
            [2, 0],
            [3, 0],
            [4, 0],
            [5, 0],
            [6, 0],
            [7, 0],
            [8, 0],
            [9, 0],
            [10, 0],
            [12, 0]
        ]), this.WMe = new Array, this.KMe = new Map, this.ZPu = new Map, this.QMe = new Map, this.whh = new Map, this.OnlyMoveForward = new Switcher_1.Switcher(!1), this.IsOpenInputAxisLog = !1, this.Ze_ = void 0, this.et_ = !1, this.fYu = new Map, this.gYu = 0, this.eKa = !1
    }
    OnInit() {
        return this.fYu.set(0, new NormalWorldInputData_1.NormalWorldInputData(0)), this.fYu.set(1, new TrapDefenseInputData_1.TrapDefenseInputData(1)), this.fYu.set(2, new SurvivorsRogueInputData_1.SurvivorsRogueInputData(2)), this.fYu.set(3, new NormalWorldMotorInputData_1.NormalWorldMotorInputData(3, 1)), this.fYu.set(4, new SpringManorInputData_1.SpringManorInputData(4)), !0
    }
    SetCurrentInputDataType(t) {
        this.gYu = t
    }
    GetCurrentInputDataType() {
        return this.gYu
    }
    GetCurrentInputData() {
        return this.fYu.get(this.gYu)
    }
    GetInputData(t) {
        return this.fYu.get(t)
    }
    GetHandlers() {
        return this.WMe
    }
    GetPressTimes() {
        return this.KMe
    }
    GetHoldTimes() {
        return this.ZPu
    }
    GetHoldTime(t) {
        if (this.ZPu.has(t)) return this.ZPu.get(t)
    }
    SetHoldTime(t, e) {
        this.ZPu.set(t, e ?? 0)
    }
    GetAxisValues() {
        return this.QMe
    }
    get LastClearAxisValue() {
        return this.eKa
    }
    ResetLastTemporaryClearAxisValues() {
        this.eKa = !1
    }
    TemporaryClearAxisValues() {
        this.eKa = !0, this.QMe.clear()
    }
    NextFrameRefreshAxisValues() {
        this.eKa = !0
    }
    QueryCommandPriority(t) {
        return this.jMe.get(t)
    }
    AddInputHandler(t) {
        this.WMe.includes(t) || (this.WMe.push(t), this.WMe.sort((t, e) => e.GetPriority() - t.GetPriority()))
    }
    IsAxisBlock(t) {
        for (const e of this.WMe)
            if (e.GetInputFilter().BlockAxis(t)) return !0;
        return !1
    }
    RemoveInputHandler(t) {
        t = this.WMe.indexOf(t); - 1 !== t && this.WMe.splice(t, 1)
    }
    OnClear() {
        this.WMe.splice(0, this.WMe.length), this.KMe.clear(), this.ZPu.clear(), this.QMe.clear();
        for (const t of this.whh.values()) t.Clear();
        return this.whh.clear(), !0
    }
    AddInputLayer(t, e) {
        let r = this.whh.get(t);
        r || (r = new InputLayer_1.InputLayerUnit, this.whh.set(t, r)), r.Add(e)
    }
    RemoveInputLayer(t) {
        var e = this.whh.get(t.UnitId);
        e && (e.Remove(t), 0 === e.LayerMap.size) && this.whh.delete(t.UnitId)
    }
    GetInputLayer(t, e) {
        return this.whh.get(t)?.LayerMap.get(e)
    }
    GetInputLayers(t) {
        return this.whh.get(t)?.GetLayerList()
    }
    GetInputCommandTransformData(t, e) {
        if (this.et_ || this.InitInputCommandTransformMap(), this.Ze_) return this.Ze_.get(t)?.get(e)
    }
    InitInputCommandTransformMap() {
        if (!this.et_) {
            this.et_ = !0;
            var t, e = new Map;
            for (const r of DataTableUtil_1.DataTableUtil.GetDataTableAllRow(24)) 0 !== r.Action && 0 !== r.State && "None" !== r.Tag.TagName && (e.has(r.Action) || e.set(r.Action, new Map), (t = e.get(r.Action)).has(r.State) ? t.get(r.State).push(r) : t.set(r.State, [r]));
            this.Ze_ = e
        }
    }
}
exports.InputModel = InputModel;
//# sourceMappingURL=InputModel.js.map