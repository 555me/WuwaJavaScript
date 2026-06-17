"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RacingBetsBulletScreenPanel = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../Util/LguiUtil");
RacingBetsBulletScreenItem_1 = require("./RacingBetsBulletScreenItem");
class RacingBetsBulletScreenPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Ue1 = 0;
        this.Be1 = 0;
        this.ke1 = 80;
        this.Oe1 = 200;
        this.qe1 = .2;
        this.Ge1 = 5;
        this.Fe1 = 0;
        this.TDe = void 0;
        this.Ne1 = new Map;
        this.Ve1 = 0;
        this.je1 = new Set;
        this.He1 = [];
        this.$e1 = [];
        this.Q01 = [];
        this.NQC = [];
        this.fGo = void 0;
        this.J_ = t =>
        {

            this.We1(t);
            this.Fe1 += t;
            this.Fe1 < this.Oe1 || this.Qe1() && (this.Fe1 %= this.Oe1; this.Ke1())
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    OnStart()
    {

        var t;
        this.TDe = TimerSystem_1.FlowTimeTimerSystem.Forever(this.J_, TimerSystem_1.MIN_TIME, 1, void 0, void 0, !1);
        this.fGo = this.GetRootItem().GetAttachUIChild(0)?.GetOwner();
        this.fGo && (t = this.GetItem(0); this.Ue1 = t.GetHeight(); this.Be1 = t.GetWidth(); this.Ve1 = Math.floor(this.Ue1 / this.ke1); this.fGo.GetUIItem().SetUIActive(!1))
    }
    We1(t)
    {

        var e = t * this.qe1;
        for (const r of this.je1)
        {

            var i = r.GetRootItem();
            s = i.GetAnchorOffsetX() - e;
            i = (i.SetAnchorOffsetX(s), -r.GetBulletScreenItemWidth());
            s < i && this.NQC.push(r)
        }
        if (0 < this.NQC.length)
        {

            for (const h of this.NQC) this.Xe1(h);
            this.NQC.length = 0
        }
    }
    async Ke1()
    {

        if (!(this.$e1.length <= 0 && this.Q01.length <= 0))
        {

            let t = 0;
            e = !1;
            0 < this.Q01.length ? (t = this.Q01.shift(); e = !0) : t = this.$e1.shift();
            var i = await this.Ye1();
            i.RefreshUi(t, e);
            this.ze1(t, i);
            i.GetRootItem().SetUIActive(!0);
            this.je1.add(i)
        }
    }
    Xe1(t)
    {

        this.je1.delete(t);
        t.GetRootItem().SetUIActive(!1);
        this.He1.push(t);
        for (const e of t.OccupiedTracks) this.Ne1.delete(e);
        t.OccupiedTracks.length = 0
    }
    ze1(t, e)
    {

        var i = this.K01(t);
        s = this.Je1(i);
        t = this.ke1 * i - e.GetBulletScreenItemHeight();
        let r = 0;
        r = t <= 0 ? 0 : Math.random() * t - t / 2;
        t = e.GetRootItem();
        t.SetAnchorOffsetX(this.Be1);
        t.SetAnchorOffsetY(-s * this.ke1 - r);
        for (let t = e.OccupiedTracks.length = 0; t < i; t++)
        {

            var h = s + t;
            this.Ne1.set(h, e), e.OccupiedTracks.push(h)
        }
    }
    OnBeforeDestroy()
    {

        this.TDe && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.TDe); this.TDe = void 0)
    }
    Je1(e)
    {

        let t = 0;
        for (; t < this.Ge1;)
        {

            t++;
            var i = Math.floor(Math.random() * (this.Ve1 + 1 - e));
            if (this.X01(i, e)) return i
        }
        for (let t = 0; t < this.Ve1; t++)
            if (this.X01(t, e)) return t;
        return 0
    }
    Qe1()
    {

        let t = 0;
        if (0 < this.Q01.length) t = this.Q01[0];
        else
        {

            if (!(0 < this.$e1.length)) return !1;
            t = this.$e1[0]
        }
        var e = this.K01(t);
        for (let t = 0; t < this.Ve1; t++)
            if (this.X01(t, e)) return !0;
        return !1
    }
    X01(e, i)
    {

        for (let t = 0; t < i; t++)
            if (!this.Ze1(e + t)) return !1;
        return !0
    }
    Ze1(t)
    {

        t = this.Ne1.get(t);
        return !t || t.GetRootItem().GetAnchorOffsetX() + t.GetBulletScreenItemWidth() < this.Be1
    }
    async Ye1()
    {

        var t, e;
        return 0 < this.He1.length ? this.He1.pop() : (t = this.et1().GetOwner(), await (e = new RacingBetsBulletScreenItem_1.RacingBetsBulletScreenItem).CreateThenShowByActorAsync(t), e)
    }
    K01(t)
    {

        return 1 === ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetsBulletScreen(t).Type ? 2 : 1
    }
    et1()
    {

        return LguiUtil_1.LguiUtil.CopyItem(this.fGo.GetUIItem(); this.GetRootItem())
    }
    SetBulletScreenShowType(t)
    {

        this.Ve1 = 2 === t ? Math.floor(this.Ue1 / this.ke1) : Math.floor(this.Ue1 / this.ke1 / 2)
    }
    PushBulletScreen(t, e)
    {

        e ? this.Q01.push(...t) : this.$e1 = t
    }
}
exports.RacingBetsBulletScreenPanel = RacingBetsBulletScreenPanel;
//# sourceMappingURL=RacingBetsBulletScreenPanel.js.map
