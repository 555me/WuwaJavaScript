"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LoginDebugView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Json_1 = require("../../../../Core/Common/Json");
Log_1 = require("../../../../Core/Common/Log");
GmAccountAll_1 = require("../../../../Core/Define/ConfigQuery/GmAccountAll");
Http_1 = require("../../../../Core/Http/Http");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
BaseConfigController_1 = require("../../../../Launcher/BaseConfig/BaseConfigController");
Platform_1 = require("../../../../Launcher/Platform/Platform");
PakKeyUpdate_1 = require("../../../../Launcher/Update/PakKeyUpdate");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
PublicUtil_1 = require("../../../Common/PublicUtil");
TimeUtil_1 = require("../../../Common/TimeUtil");
GlobalData_1 = require("../../../GlobalData");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
LoginDefine_1 = require("../../Login/Data/LoginDefine");
LoginController_1 = require("../../Login/LoginController");
ReconnectDefine_1 = require("../../ReConnect/ReconnectDefine");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
GameSettingsManager_1 = require("../../../GameSettings/GameSettingsManager");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
class LoginDebugView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.IRe = void 0;
        this._3t = -1;
        this.u3t = void 0;
        this.c3t = void 0;
        this.m3t = void 0;
        this.d3t = () =>
        {
            ControllerHolder_1.ControllerHolder.ReConnectController.Logout(ReconnectDefine_1.ELogoutReason.LoginViewQuit)
        };
        this.C3t = () =>
        {
            ModelManager_1.ModelManager.LoginModel.IsLoginStatus(LoginDefine_1.ELoginStatus.Init) ? "" === this.GetInputText(2).Text ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("LoginFailEmptyAccount") : this.g3t(() =>
            {
                Platform_1.Platform.IsWindowsPlatform() || UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.DepthOfFieldQuality 1");
                this.CloseMe(e =>
                {
                    e && UiManager_1.UiManager.OpenView("LoginView")
                })
            }) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "正在登录中, 请勿重复操作！")
        };
        this.f3t = () =>
        {
            ModelManager_1.ModelManager.LoginModel.IsLoginStatus(LoginDefine_1.ELoginStatus.Init) ? "" === this.GetInputText(2).Text ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("LoginFailEmptyAccount") : this.g3t(() =>
            {
                Platform_1.Platform.IsWindowsPlatform() || UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.DepthOfFieldQuality 1"), ModelManager_1.ModelManager.LoginModel.SetPlayerName("一键登录账号");
                this.p3t()
            }) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "正在登录中, 请勿重复操作！")
        };
        this.v3t = () =>
        {
            ModelManager_1.ModelManager.LoginModel.IsLoginStatus(LoginDefine_1.ELoginStatus.Init) ? this.g3t(() =>
            {
                Platform_1.Platform.IsWindowsPlatform() || UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.DepthOfFieldQuality 1");
                var e = this.M3t();
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "生成账号", ["ip", e]);
                this.GetInputText(2).SetText(e), ModelManager_1.ModelManager.LoginModel.SetAccount(e), ModelManager_1.ModelManager.LoginModel.SetPlayerName("一键登录账号");
                this.p3t()
            }) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "正在登录中, 请勿重复操作！")
        };
        this.E3t = e =>
        {
            this.GetSprite(8).SetUIActive(1 === e)
        };
        this.$Km = e =>
        {
            this.GetSprite(10).SetUIActive(1 === e);
            Platform_1.Platform.IsFakeCloudGame = 1 === e, GameSettingsManager_1.GameSettingsManager.Clear()
        };
        this.S3t = e =>
        {
            this.GetSprite(12).SetUIActive(1 === e)
        };
        this.zIa = e =>
        {
            1 === e ? (ModelManager_1.ModelManager.LoginModel.IsCopyAccount = !0; this.GetItem(19)?.SetUIActive(!0)) : (ModelManager_1.ModelManager.LoginModel.IsCopyAccount = !1; this.GetItem(19)?.SetUIActive(!1))
        };
        this.y3t = e =>
        {
            var i; -
            1 !== e && (ModelManager_1.ModelManager.LoginModel.IsLoginStatus(LoginDefine_1.ELoginStatus.Init) ? (i = ModelManager_1.ModelManager.LoginModel.GetRecentlyAccountList(); this.GetInputText(2).SetText(i[e]), "" === this.GetInputText(2).Text ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("LoginFailEmptyAccount") : this.g3t(() =>
            {
                this.p3t()
            })) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "正在登录中, 请勿重复操作！"))
        };
        this.I3t = e =>
        {
            -1 !== (this._3t = e) && (ModelManager_1.ModelManager.LoginModel.IsLoginStatus(LoginDefine_1.ELoginStatus.Init) || Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "正在登录中, 请勿重复操作！"), UiManager_1.UiManager.OpenView("LoginDebugPlayerNameView"; this.T3t))
        };
        this.T3t = () =>
        {
            var e, i, t, o;
            r = this._3t;
            r < 0 || (e = ModelManager_1.ModelManager.LoginModel.GetPlayerName(); t = (i = GmAccountAll_1.configGmAccountAll.GetConfigList())[r].FirstName; o = this.M3t(); this.GetInputText(2).SetText("" + e + t + "-" + o); ModelManager_1.ModelManager.SundryModel.AccountGmId = i[r].GmOrderListId, Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "创建新的GM账号", ["index", "" + r], ["配置id", "" + i[r].Id]), "" === this.GetInputText(2).Text ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("LoginFailEmptyAccount") : this.g3t(() =>
            {
                this.p3t()
            }))
        };
        this.L3t = () =>
        {
            var i = this.GetInputText(13).GetText();
            e = this.GetDropdown(4);
            if (StringUtils_1.StringUtils.IsEmpty(i)) e.SetOptions(this.u3t);
            else
            {
                this.c3t.Empty();
                for (let e = 0; e < this.u3t.Num(); e++)
                {
                    var t = this.u3t.Get(e);
                    t.TextOrConfigTableName.includes(i) && this.c3t.Add(t)
                }
                0 !== this.c3t.Num() && (e.Options.Empty(); e.SetOptions(this.c3t))
            }
        };
        this.lLu = e =>
        {
            var i = ModelManager_1.ModelManager.LoginModel.GetServerInfoList();
            i ? (i = i[e]) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 64, "切换服务器IP", ["ServerIp", i.Ip]); this.GetInputText(14).SetText(i.Ip)) : Log_1.Log.CheckError() && Log_1.Log.Error("Login", 64, "切换服务器IP失败, 服务器列表为空", ["SelectIndex", e])
        };
        this.D3t = (e, i, t) =>
        {
            var o;
            if (0 === t) return (o = BaseConfigController_1.BaseConfigController.GetPrivateServers()) ? (o = o.serverUrl, Http_1.Http.Get(o, void 0; this.R3t), void(this.IRe = TimerSystem_1.GameplayTimerSystem.Delay(() =>
            {
                this.IRe = void 0;
                this.R3t(!1, void 0, void 0, !0)
            }, 5 * TimeUtil_1.TimeUtil.InverseMillisecond))) : void 0;
            3 === t ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenConfirmBoxByText(`私服列表域名解析失败[${e}], 可能是本地开了VPN, 请关闭后重试`) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenConfirmBoxByText(`私服列表获取失败[${e}], EIcmpResponseStatus:` + t)
        };
        this.R3t = (e = 0, i; t = void 0; o = !0) =>
        {
            var r;
            void 0 !== this.IRe && (TimerSystem_1.GameplayTimerSystem.Remove(this.IRe); this.IRe = void 0), ModelManager_1.ModelManager.LoginModel.AddExtraServer(), t && ((r = Json_1.Json.Parse(t)) ? ModelManager_1.ModelManager.LoginModel.AddServerInfos(r) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 42, "序列化ServerInfo失败", ["JsonData", t])), o && ModelManager_1.ModelManager.LoginModel.AddDataTableServers();
            this.U3t()
        };
        this.Ckt = e =>
        {
            e && ControllerHolder_1.ControllerHolder.BlackScreenController.AddBlackScreen("None", "LoginFinish")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UITextInputComponent], [3, UE.UIDropdownComponent], [4, UE.UIDropdownComponent], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent], [7, UE.UIExtendToggle], [8, UE.UISprite], [9, UE.UIExtendToggle], [10, UE.UISprite], [11, UE.UIExtendToggle], [12, UE.UISprite], [13, UE.UITextInputComponent], [14, UE.UITextInputComponent], [15, UE.UIDropdownComponent], [16, UE.UIDropdownComponent], [17, UE.UITextInputComponent], [18, UE.UIExtendToggle], [19, UE.UIItem], [20, UE.UITextInputComponent]];
        this.BtnBindInfo = [[0;
this.d3t], [1;
this.C3t], [5;
this.v3t], [6;
this.f3t], [7;
this.E3t], [9;
this.$Km], [11;
this.S3t], [18;
this.zIa]]
    }
    OnStart()
    {
        this.m3t = (0, puerts_1.toManualReleaseDelegate)(this.D3t), ModelManager_1.ModelManager.LoginModel.InitConfig(), ModelManager_1.ModelManager.LoginModel.FixLoginFailInfo(), ModelManager_1.ModelManager.LoginModel.InitRecentlyAccountList();
        this.GetExtendToggle(18)?.SetToggleState(0);
        this.GetItem(19)?.SetUIActive(!1);
        this.u3t = UE.NewArray(UE.UIDropdownOptionData);
        this.c3t = UE.NewArray(UE.UIDropdownOptionData);
        this.GetInputText(13).OnTextChange.Bind(this.L3t);
        this.GetDropdown(3).OnSelectChange.Bind(this.lLu);
        this._Lu();
        this.GetInputText(2).SetText(ModelManager_1.ModelManager.LoginModel.GetAccount());
        this.A3t()
    }
    U3t()
    {
        this.P3t();
        this.x3t();
        this.w3t();
        this.WKm();
        this.B3t(), GlobalData_1.GlobalData.IsPlayInEditor && !UiManager_1.UiManager.IsViewShow("LoginStatusView") && UiManager_1.UiManager.OpenView("LoginStatusView");
        this.b3t();
        this.q3t();
        ModelManager_1.ModelManager.LoginModel.SmokeTestReady = !0
    }
    P3t()
    {
        var t = this.GetDropdown(3);
        if (t)
        {
            var e;
            o = t.GetOption(0).Sprite;
            r = (t.Options.Empty(), ModelManager_1.ModelManager.LoginModel.GetServerInfoList());
            a = this.tFn();
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "debug 登录信息", ["serverIp", a], ["serverInfoList", r]);
            let i = !1;
            if (r)
                for (let e = 0; e < r.length;
                    ++e)
                {
                    var n = r[e];
                    t.Options.Add(new UE.UIDropdownOptionData(n.Name, o, 0, ""));
                    n.Ip === a && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 10, "设置服务器下拉列表", ["Value", e]); t.Value = e, t.CaptionText.UIText.SetText(n.Name); this._Lu(); i = !0)
                }
            i || r && 0 < r.length && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 10, "设置服务器下拉列表", ["Value", 0]); e = r[t.Value = 0], t.CaptionText.UIText.SetText(e.Name))
        }
    }
    _Lu()
    {
        var e = this.tFn() ?? "";
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 64, "设置服务器IP", ["ServerIp", e]);
        this.GetInputText(14).SetText(e)
    }
    x3t()
    {
        var o = this.GetDropdown(4);
        if (o)
        {
            var e;
            r = o.GetOption(0).Sprite;
            a = (o.Options.Empty(), ModelManager_1.ModelManager.LoginModel.GetSingleMapList());
            n = ModelManager_1.ModelManager.LoginModel.GetSingleMapId();
            s = ConfigManager_1.ConfigManager.LoginConfig.GetDefaultSingleMapId();
            let i = void 0;
            t = !1;
            if (a)
                for (let e = 0; e < a.length;
                    ++e)
                {
                    var _ = a[e];
                    g = _.MapId + "-" + _.MapName;
                    l = new UE.UIDropdownOptionData(g, r, 0, "");
                    this.u3t.Add(l), o.Options.Add(l);
                    _.MapId === n && (o.Value = e, o.CaptionText.UIText.SetText(g); t = !0);
                    _.MapId === s && (i = e)
                }
            t || (e = i || 0, a && a.length > e && (e = (e = a[o.Value = e]).MapId + "-" + e.MapName, o.CaptionText.UIText.SetText(e)))
        }
    }
    w3t()
    {
        var e;
        this.GetExtendToggle(7) && (e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.LoginSex, !0) ? 1 : 0; this.GetExtendToggle(7).SetToggleState(e); this.E3t(e))
    }
    WKm()
    {
        this.GetExtendToggle(9) && (this.GetExtendToggle(9).SetToggleState(0); this.$Km(0))
    }
    B3t()
    {
        var e;
        i = this.GetExtendToggle(11);
        i && (e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.SkipPlot, !1) ? 1 : 0; i.SetToggleState(e); this.S3t(e); i.GetRootComponent().SetUIActive(!1))
    }
    OnBeforeDestroy()
    {
        this.m3t && ((0, puerts_1.releaseManualReleaseDelegate)(this.D3t); this.m3t = void 0);
        this.GetDropdown(15).OnSelectChange.Unbind(), ModelManager_1.ModelManager.LoginModel.SaveRecentlyAccountList(), ModelManager_1.ModelManager.LoginModel.CleanConfig(), ModelManager_1.ModelManager.LoginModel.SetServerId(this.GetInputText(20).GetText())
    }
    q3t()
    {
        var e = this.GetDropdown(16);
        if (e)
        {
            e.CaptionText.UIText.text = "选择最近登录账号";
            var i = e.GetOption(0).Sprite;
            t = (e.Options.Empty(), ModelManager_1.ModelManager.LoginModel.GetRecentlyAccountList());
            if (t)
                for (const o of t) e.Options.Add(new UE.UIDropdownOptionData(o, i, 0, ""));
            e.OnSelectChange.Bind(this.y3t)
        }
    }
    b3t()
    {
        var e = this.GetDropdown(15);
        if (e)
        {
            var i = e.GetOption(0).Sprite;
            t = (e.Options.Empty(), GmAccountAll_1.configGmAccountAll.GetConfigList());
            for (const o of t) e.Options.Add(new UE.UIDropdownOptionData(o.GmName, i, 0, ""));
            e.CaptionText.UIText.SetText("创建指定GM账号"), e.OnSelectChange.Bind(this.I3t)
        }
    }
    p3t()
    {
        PakKeyUpdate_1.PakKeyUpdate.CheckPakKey(() =>
        {
            LoginController_1.LoginController.GetHttp(!0)
        }, void 0).catch(e =>
        {})
    }
    M3t()
    {
        return `${PublicUtil_1.PublicUtil.GetLocalHost()}[${TimeUtil_1.TimeUtil.DateFormat(new Date)}]`
    }
    aGn(e)
    {
        var i, t;
        if (e = e.trim().replace(/^https?:\/\//, "").replace(/\/+$/, ""), !StringUtils_1.StringUtils.IsEmpty(e)) return e.startsWith("[") ? (t = e.indexOf("]")) < 0 ? void 0 : (i = e.substring(t + 1),
        {
            Ip: e.substring(0, t + 1),
            Port: i.startsWith(":") ? i.substring(1) : void 0
        }) : 2 <= (e.match(/:/g) || []).length ?
        {
            Ip: `[${e}]`
        } : 0 <= (t = e.indexOf(":")) ?
        {
            Ip: e.substring(0, t),
            Port: e.substring(t + 1)
        } :
        {
            Ip: e
        }
    }
    static nOS(e)
    {
        return e.startsWith("[") || /^(\d{1,3}\.){3}\d{1,3}$/.test(e)
    }
    static async sOS(e)
    {
        var i = new Promise(o =>
        {
            const r = (e, i) =>
            {
                let t = "";
                0 === e && 0 < i.Num() && (t = i.Get(0)), (0, puerts_1.releaseManualReleaseDelegate)(r), o(t)
            };
            UE.KuroDNS.DNSResolution(e, new UE.FName(""), (0, puerts_1.toManualReleaseDelegate)(r))
        });
        let t;
        var o = new Promise(e =>
        {
            t = TimerSystem_1.TimerSystem.Delay(() => e(""), 1e3)
        });
        i = await Promise.race([i, o]);
        return void 0 !== t && TimerSystem_1.TimerSystem.Remove(t), i
    }
    async aOS(e, i)
    {
        var t = await LoginDebugView.sOS(e);
        StringUtils_1.StringUtils.IsEmpty(t) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Login", 64, "手动输入的域名解析失败, 忽略本次输入", ["Domain", e]) : this.hOS(e, ""), i()
    }
    hOS(e, i)
    {
        ModelManager_1.ModelManager.LoginModel.SetServerName("手动输入IP地址服务器");
        this.iFn(e, 2), ModelManager_1.ModelManager.LoginModel.TrySetCustomServerPort(i, 2)
    }
    g3t(e)
    {
        var i = this.GetDropdown(4);
        let t = i?.Value; -
        1 === t && (t = 0);
        var o = i.GetOption(t);
        let r = -1;
        for (let e = 0; e < this.u3t.Num(); e++)
            if (this.u3t.Get(e).TextOrConfigTableName === o.TextOrConfigTableName)
            {
                r = e;
                break
            } - 1 === r && (Log_1.Log.CheckError() && Log_1.Log.Error("Login", 10, "当前选择的地图 在初始地图数据集合里 不存在", ["地图名称", o.TextOrConfigTableName]); r = 0), void 0 !== r && 0 <= r && (i = ModelManager_1.ModelManager.LoginModel.GetSingleMapIp(r)) && ModelManager_1.ModelManager.LoginModel.SetSingleMapId(i);
        var i = this.GetDropdown(3);
        if (i)
        {
            let e = i.GetValue();
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 10, "获取服务器下拉列表当前设置值", ["serverValue", e]), void 0 !== e && (e < 0 && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Login", 10, "服务器下拉列表当前设置值不符合预期,默认为0"); e = 0), (i = ModelManager_1.ModelManager.LoginModel.GetServerInfo(e)) ? (ModelManager_1.ModelManager.LoginModel.SetServerName(i.Name); this.iFn(i.Ip, 1)) : (i = ModelManager_1.ModelManager.LoginModel.GetServerInfoList(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 10, "获取服务器数据为空", ["serverInfoList", i])))
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 10, "服务器下拉列表节点获取不到");
        let a;
        var i = this.GetInputText(14).GetText();
        i = (StringUtils_1.StringUtils.IsEmpty(i) || (i = this.aGn(i)) && (LoginDebugView.nOS(i.Ip) ? this.hOS(i.Ip, i.Port) : a = i.Ip); 1 === this.GetExtendToggle(7).ToggleState ? LoginDefine_1.ELoginSex.Girl : LoginDefine_1.ELoginSex.Boy);
        n = (LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.LoginSex; i === LoginDefine_1.ELoginSex.Girl), ModelManager_1.ModelManager.LoginModel.SetPlayerSex(i), ModelManager_1.ModelManager.LoginModel.SetAccount(this.GetInputText(2).Text), ModelManager_1.ModelManager.LoginModel.SetSourceAccount(this.GetInputText(17).Text); 1 === this.GetExtendToggle(11).ToggleState);
        LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.SkipPlot, n), Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "已保存登录数据", ["ServerIp";
this.tFn()], ["CustomServerPort", ModelManager_1.ModelManager.LoginModel.GetCustomServerPort()], ["SingleId", ModelManager_1.ModelManager.LoginModel.GetSingleMapId()], ["MultiMapId", ModelManager_1.ModelManager.LoginModel.GetMultiMapId()], ["Account", ModelManager_1.ModelManager.LoginModel.GetAccount()], ["LoginSex", LoginDefine_1.ELoginSex[i]]), void 0 !== a ? this.aOS(a, e).catch(() =>
        {}) : e()
    }
    A3t()
    {
        var e, i;
        ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() || (e = BaseConfigController_1.BaseConfigController.GetPrivateServers()) && (ModelManager_1.ModelManager.LoginModel.AddServerInfoByCdn(), e.enable ? 0 <= (i = e.serverUrl.match(/:\/\/.*?\//g)).length ? (i = i[0], UE.KuroStaticLibrary.IcmpPing(i.substring(3, i.length - 1), 5; this.m3t)) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenConfirmBoxByText(`私服域名截取失败[${e.serverUrl}]`) : this.R3t(!1, void 0, void 0, !1))
    }
    iFn(e, i)
    {
        ModelManager_1.ModelManager.LoginModel.SetServerIp(e, i), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.LoginDebugServerIp, e)
    }
    tFn()
    {
        var e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.LoginDebugServerIp, "-1");
        return "-1" === e ? ModelManager_1.ModelManager.LoginModel.GetServerIp() : e
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LoginRequestResult; this.Ckt)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LoginRequestResult; this.Ckt)
    }
}
exports.LoginDebugView = LoginDebugView;
//# sourceMappingURL=LoginDebugView.js.map
