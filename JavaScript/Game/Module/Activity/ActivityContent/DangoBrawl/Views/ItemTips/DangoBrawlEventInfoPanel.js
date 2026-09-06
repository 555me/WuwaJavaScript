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
        this.SNS = void 0;
        this.RS = !1;
        this.hxS = void 0;
        this.MNS = [];
        this.btu = () =>
        {
            DangoBrawlEventInfoPanel.ENS() && !this.RS && (this.TxS(); this.SNS?.ShowTips(!1))
        };
        this.Rtu = () =>
        {
            DangoBrawlEventInfoPanel.ENS() && !this.RS && this.INS()
        };
        this.TNS = () =>
        {
            this.TxS();
            this.RS ? (this.RS = !1; this.SNS?.Hide()) : (this.RS = !0; this.SNS?.ShowTips(!0))
        };
        this.RNS = () =>
        {
            this.RS = !1;
            this.TxS()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.TNS]]
    }
    async OnBeforeStartAsync()
    {
        this.SNS = new DangoBrawlEventTips_1.DangoBrawlEventTips, await this.SNS.CreateByActorAsync(this.GetItem(3).GetOwner());
        this.SNS.SetUiActive(!1);
        this.SNS.SetKeepOpenItem(this.GetButton(0)?.GetRootComponent());
        this.SNS.OnTipsClosed = this.RNS;
        var i = this.GetButton(0);
        i?.OnPointEnterCallBack.Bind(this.btu), i?.OnPointExitCallBack.Bind(this.Rtu)
    }
    OnBeforeDestroy()
    {
        this.TxS();
        var i = this.GetButton(0);
        i?.OnPointEnterCallBack.Unbind(), i?.OnPointExitCallBack.Unbind(), void 0 !== this.SNS && (this.SNS.OnTipsClosed = void 0)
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
        o = (this.MNS.splice(0); this.MNS.push(...r), 0 < i);
        t = (t.SetUIActive(o), i > DangoBrawlDefine_1.DangoBrawlConst.MinEventCount);
        s.SetUIActive(t);
        this.SNS.Refresh([...r])
    }
    GetLatestEventIconAbsPos(i)
    {
        if (0 !== this.MNS.length && this.MNS[this.MNS.length - 1] === i)
        {
            const t = this.MNS.length - 1;
            i = 0 == (i = t) ? this.GetTexture(1) : 1 == i ? this.GetTexture(2) : void 0;
            if (void 0 !== i && i.IsValid()) return [i.GetLGUISpaceAbsolutePosition(), t]
        }
    }
    HideTips()
    {
        this.TxS(), !(this.RS = !1) === this.SNS?.GetActive() && this.SNS.Hide()
    }
    static ENS()
    {
        return !Info_1.Info.IsMobileInputModel()
    }
    INS()
    {
        this.TxS();
        this.hxS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.hxS = void 0;
            this.RS || this.SNS?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    TxS()
    {
        this.hxS?.Remove();
        this.hxS = void 0
    }
}
exports.DangoBrawlEventInfoPanel = DangoBrawlEventInfoPanel;
//# sourceMappingURL=DangoBrawlEventInfoPanel.js.map
