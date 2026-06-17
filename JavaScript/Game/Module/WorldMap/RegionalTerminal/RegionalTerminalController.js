"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalController = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../Core/Net/Net"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    RegionalTerminalDefine_1 = require("./RegionalTerminalDefine");
class RegionalTerminalController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return this.OnRegisterNetEvent(), !0
        }
        static OnClear() {
            return this.OnUnRegisterNetEvent(), !0
        }
        static OnRegisterNetEvent() {
            Net_1.Net.Register(27105, RegionalTerminalController.G$f)
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(27105)
        }
        static RequestTerminalPinOperation(r, o, n) {
            var e = new Protocol_1.Aki.Protocol.oXm;
            e.s5n = r, e.nKn = o, Net_1.Net.Call(29002, e, e => {
                e ? e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 20701), n?.(!1)) : (ModelManager_1
                    .ModelManager.RegionalTerminalModel.UpdateGameplayPin(r, o), n?.(!0)) : n?.(!1)
            })
        }
        static OpenTerminalOverviewView(e) {
            var r = new RegionalTerminalDefine_1.RegionalTerminalViewParams;
            r.GameplayId = e ?? 0, UiManager_1.UiManager.OpenView("RegionalTerminalOverviewView", r)
        }
    }(exports.RegionalTerminalController = RegionalTerminalController)
    .G$f = e => {
        ModelManager_1.ModelManager.RegionalTerminalModel.InitGameplayPin(e.hXm ?? []);
        for (const r of e.vNf) ModelManager_1.ModelManager.RegionalTerminalModel.UpdateFuncIdConditionFinishedState(r
            .d6n, r.yNf ?? []);
        if (0 < e.xvg.length) {
            for (const o of e.xvg) ModelManager_1.ModelManager.RegionalTerminalModel.SetUnlockAreaMapGroupId(o);
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 37, "[RegionalTerminal] UnlockAreaMapGroup", ["Ids", e.xvg])
        }
    };
//# sourceMappingURL=RegionalTerminalController.js.map
