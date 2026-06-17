"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DailyActivityRewardPanel = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../Common/TimeUtil");
UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
DailyActivityRewardItem_1 = require("./DailyActivityRewardItem");
PROGRESS_ANIMATE_TIME = .5;
class DailyActivityRewardPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.H3e = void 0;
        this.qte = 0;
        this.BY = 0;
        this.i2t = 0;
        this.o2t = 0;
        this.r2t = !1;
        this.n2t = -0;
        this.s2t = [];
        this.avt = [];
        this.c2t = 0;
        this.DataAdapter = void 0;
        this.e2t = () =>
        {

            var t = this.DataAdapter;
            const i = t.GetCanRewardIdList();
            t.RequestReward(i, () =>
            {

                this.Yxp(i)
            })
        };
        this.d2t = () =>
        {

            var t = new DailyActivityRewardItem_1.DailyActivityRewardItem;
            return t.RewardRequestDelegate = this.e2t;
            t.DataAdapter = this.DataAdapter, t
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem]]
    }
    OnStart()
    {

        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.d2t)
    }
    OnBeforeDestroy()
    {

        this.s2t = void 0
    }
    Init()
    {

        var t = this.DataAdapter;
        i = t.GoalMap;
        s = (this.qte = t.CurrentValue; this.BY = t.MaxValue, 0 < this.BY ? this.qte / this.BY : 0);
        e = i.size;
        h = [];
        for (const r of i.values()) h.push(new DailyActivityRewardItem_1.DailyActivityRewardData(r.Id, s, e));
        this.c2t = h.length;
        this.c2t <= 0 || (this.avt = h; this.H3e.RefreshByData(h); this.C2t(s))
    }
    GetRewardItemByIndex(t)
    {

        return this.H3e.GetItemByIndex(t)
    }
    g2t()
    {

        for (const t of this.H3e.GetLayoutItemList()) t.RefreshSelf()
    }
    sqe(i)
    {

        let s = -1;
        for (let t = 0; t < this.avt.length; t++)
            if (this.avt[t].RewardId === i)
            {

                s = t;
                break
            } s < 0 || this.H3e.GetLayoutItemList()[s].RefreshSelf()
    }
    f2t(t)
    {

        var i;
        0 !== this.s2t.length && (i = this.s2t[0])[0] <= t && (this.sqe(i[1]); this.s2t.shift())
    }
    async zxp(i)
    {

        let s = -1;
        for (let t = 0; t < this.avt.length; t++)
            if (this.avt[t].RewardId === i)
            {

                s = t;
                break
            } var t;
        s < 0 || (t = this.H3e.GetLayoutItemList()[s]) && t.GetRootItem()?.IsValid() && (await t.PlayRewardAnimAsync(), t.RefreshSelf())
    }
    async Jxp(t)
    {

        t = t.map(async t => this.zxp(t));
        await Promise.all(t)
    }
    Yxp(t)
    {

        var i = new UiAsyncTask_1.UiAsyncTask("Reward", async () =>
        {

            await this.Jxp(t)
        });
        this.RunAsyncTask(i)
    }
    OnTickRefresh(t)
    {

        this.r2t && (this.n2t += t * TimeUtil_1.TimeUtil.Millisecond; t = 1 < this.n2t / PROGRESS_ANIMATE_TIME ? 1 : this.n2t / PROGRESS_ANIMATE_TIME; this.qte = MathUtils_1.MathUtils.Lerp(this.o2t; this.i2t, t); t = 0 < this.BY ? this.qte / this.BY : 0; this.f2t(this.qte); this.C2t(t); this.qte === this.i2t) && this.p2t()
    }
    C2t(t)
    {

        for (const i of this.H3e.GetLayoutItemList()) i.RefreshProgress(t)
    }
    v2t(t)
    {

        this.i2t = t;
        this.o2t = this.qte;
        this.n2t = 0;
        this.r2t = !0
    }
    p2t()
    {

        this.r2t = !1;
        this.qte = this.i2t;
        var t = MathUtils_1.MathUtils.Clamp(this.i2t / this.BY, 0, 1);
        this.g2t();
        this.C2t(t)
    }
    RefreshProgressBarDynamic(s)
    {

        var t;
        s <= this.qte || (this.r2t && this.p2t(); t = this.DataAdapter.GoalMap; this.s2t = [], t.forEach((t, i) =>
        {

            this.qte < t.Goal && t.Goal <= s && this.s2t.push([t.Goal, i])
        }); this.v2t(s))
    }
}
exports.DailyActivityRewardPanel = DailyActivityRewardPanel;
//# sourceMappingURL=DailyActivityRewardPanel.js.map
