"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevController = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LogReportDefine_1 = require("../../../Module/LogReport/LogReportDefine"),
    UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LogController_1 = require("../../../World/Controller/LogController");
class RoleDevController extends UiControllerBase_1.UiControllerBase {
        static OnRegisterNetEvent() {
            Net_1.Net.Register(24769, RoleDevController.RoleUpdateDevelopTargetNotify), Net_1.Net.Register(26812,
                RoleDevController.RoleDevelopConfigUpdateNotify)
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(24769), Net_1.Net.UnRegister(26812)
        }
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, RoleDevController.xkt)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, RoleDevController.xkt)
        }
        static async RequestRoleDevelopConfigAndOpenView(e) {
            await ControllerHolder_1.ControllerHolder.HandBookController.RoleIllustratedInfoRequest(),
                RoleDevController.RequestRoleDevelopConfig(() => {
                    RoleDevController.OpenRoleDevelopView(e)
                })
        }
        static OpenRoleDevelopView(e) {
            UiManager_1.UiManager.OpenView("RoleDevRootView", e)
        }
        static RequestRoleDevelopConfig(r) {
            var e = Protocol_1.Aki.Protocol.imd.create();
            e.K7n = ModelManager_1.ModelManager.RoleDevModel.Version, Net_1.Net.Call(17287, e, e => {
                var o;
                e ? (o = e.Pb_) ? (ModelManager_1.ModelManager.RoleDevModel.UpdateRoleDevConfig(o), r?.()) :
                    Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 97,
                        "RoleDevelopConfig Proto_Configs为空", ["response", e]) : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("RoleDev", 88, "RoleDevelopConfig请求无响应", ["response", e])
            })
        }
        static RequestRecordRoleMarkOperation(e) {
            var o = Protocol_1.Aki.Protocol.IFd.create();
            o.Q6n = e, o.IWn = 2, Net_1.Net.Call(24408, o, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24408) : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("RoleDev", 88, "RoleUpdateDevelopTarget请求无响应", ["response", e])
            })
        }
        static UKd(o, r, t) {
            try {
                var e = RoleDevController.xKd(o),
                    l = new LogReportDefine_1.RoleDevLogEvent;
                return l.i_role_id = o, l.i_role_type = e, l.i_main_page = r, l.i_sub_page = t, l
            } catch (e) {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("RoleDev", 88,
                        "构建角色培养日志数据失败", e, ["roleId", o], ["mainPage", r], ["subPage", t]) : Log_1.Log
                .CheckError() && Log_1.Log.Error("RoleDev", 88, "构建角色培养日志数据失败", ["roleId", o], ["mainPage", r], [
                        "subPage", t
                    ], ["error", String(e)])
            }
        }
        static xKd(o) {
            try {
                return ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o) ? 1 : 0
            } catch (e) {
                return Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 88, "获取角色类型失败", ["roleId", o], ["error",
                    String(e)
                ]), 0
            }
        }
        static LogRoleDevPageClick(e, o) {
            e = RoleDevController.UKd(e, o, -1);
            e && LogController_1.LogController.LogRoleDevPush(e)
        }
        static LogRoleDevSubPageClick(e, o, r) {
            e = RoleDevController.UKd(e, o, r);
            e && LogController_1.LogController.LogRoleDevPush(e)
        }
    }(exports.RoleDevController = RoleDevController)
    .xkt = () => {
        RoleDevController.RequestRoleDevelopConfig()
    }, RoleDevController.RoleUpdateDevelopTargetNotify = e => {
        e = e.Q6n;
        ModelManager_1.ModelManager.RoleDevModel && ModelManager_1.ModelManager.RoleDevModel.UpdateDevTargetRoleId(e),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleDevTargetRoleIdChange)
    }, RoleDevController.RoleDevelopConfigUpdateNotify = e => {
        e = e.Pb_;
        e ? ModelManager_1.ModelManager.RoleDevModel.UpdateRoleDevConfig(e) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "RoleDev", 97, "RoleDevelopConfigUpdateNotify Proto_Configs为空")
    };
//# sourceMappingURL=RoleDevController.js.map
