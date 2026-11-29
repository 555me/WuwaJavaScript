"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlEventInfoPanel = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../../Core/Common/Info");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlEventTips_1 = require("./DangoBrawlEventTips");
class DangoBrawlEventInfoPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.zcM = void 0;
        this.RS = !1;
        this.OsM = void 0;
        this.JcM = [];
        this.btu = () =>
        {
            DangoBrawlEventInfoPanel.ZcM() && !this.RS && (this.taM(); this.zcM?.ShowTips(!1))
        };
        this.Rtu = () =>
        {
            DangoBrawlEventInfoPanel.ZcM() && !this.RS && this.edM()
        };
        this.tdM = () =>
        {
            this.taM();
            this.RS ? (this.RS = !1; this.zcM?.Hide()) : (this.RS = !0; this.zcM?.ShowTips(!0))
        };
        this.idM = () =>
        {
            this.RS = !1;
            this.taM()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.tdM]]
    }
    async OnBeforeStartAsync()
    {
        this.zcM = new DangoBrawlEventTips_1.DangoBrawlEventTips, await this.zcM.CreateByActorAsync(this.GetItem(3).GetOwner());
        this.zcM.SetUiActive(!1);
        this.zcM.SetKeepOpenItem(this.GetButton(0)?.GetRootComponent());
        this.zcM.OnTipsClosed = this.idM;
        var i = this.GetButton(0);
        i?.OnPointEnterCallBack.Bind(this.btu), i?.OnPointExitCallBack.Bind(this.Rtu)
    }
    OnBeforeDestroy()
    {
        this.taM();
        var i = this.GetButton(0);
        i?.OnPointEnterCallBack.Unbind(), i?.OnPointExitCallBack.Unbind(), void 0 !== this.zcM && (this.zcM.OnTipsClosed = void 0)
    }
    async Refresh(i)
    {
        var t = this.GetTexture(1);
        s = this.GetTexture(2);
        e = (t.SetUIActive(!1); s.SetUIActive(!1), [t, s]);
        r = [];
        h = [];
        for (const v of i)
        {
            var n;
            a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetShopEvtConfigById(v);
            void 0 !== a && a.IsShowTips && (n = r.length, r.push(v), n < e.length) && h.push(this.SetTextureAsync(a.Icon, e[n]))
        }
        await Promise.all(h);
        var i = r.length;
        o = (this.JcM.splice(0); this.JcM.push(...r), 0 < i);
        t = (t.SetUIActive(o), i > DangoBrawlDefine_1.DangoBrawlConst.MinEventCount);
        s.SetUIActive(t);
        this.zcM.Refresh([...r])
    }
    GetLatestEventIconAbsPos(i)
    {
        if (0 !== this.JcM.length && this.JcM[this.JcM.length - 1] === i)
        {
            const t = this.JcM.length - 1;
            i = 0 == (i = t) ? this.GetTexture(1) : 1 == i ? this.GetTexture(2) : void 0;
            if (void 0 !== i && i.IsValid()) return [i.GetLGUISpaceAbsolutePosition(), t]
        }
    }
    HideTips()
    {
        this.taM(), !(this.RS = !1) === this.zcM?.GetActive() && this.zcM.Hide()
    }
    static ZcM()
    {
        return !Info_1.Info.IsMobileInputModel()
    }
    edM()
    {
        this.taM();
        this.OsM = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.OsM = void 0;
            this.RS || this.zcM?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    taM()
    {
        this.OsM?.Remove();
        this.OsM = void 0
    }
}
exports.DangoBrawlEventInfoPanel = DangoBrawlEventInfoPanel;
//# sourceMappingURL=DangoBrawlEventInfoPanel.js.map
