"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DailyActivityRewardPanel = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    DailyActivityRewardItem_1 = require("./DailyActivityRewardItem"),
    PROGRESS_ANIMATE_TIME = .5;
class DailyActivityRewardPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.H3e = void 0, this.qte = 0, this.BY = 0, this.i2t = 0, this.o2t = 0, this.r2t = !1, this.n2t = -0, this.s2t = [], this.avt = [], this.c2t = 0, this.e2t = () => {
            const t = ModelManager_1.ModelManager.DailyActivityModel.GetCanRewardIdList();
            ControllerHolder_1.ControllerHolder.DailyActivityController.RequestDailyActivityReward(t, () => {
                this.Oop(t)
            })
        }, this.d2t = () => {
            var t = new DailyActivityRewardItem_1.DailyActivityRewardItem;
            return t.RewardRequestDelegate = this.e2t, t
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.d2t)
    }
    OnBeforeDestroy() {
        this.s2t = void 0
    }
    Init() {
        var t = ModelManager_1.ModelManager.DailyActivityModel,
            i = t.DailyActivityGoalMap,
            e = (this.qte = t.ActivityValue, this.BY = t.ActivityMaxValue, this.qte / this.BY),
            s = i.size,
            r = [];
        for (const a of i.values()) r.push(new DailyActivityRewardItem_1.DailyActivityRewardData(a.Id, e, s));
        this.c2t = r.length, this.c2t <= 0 || (this.avt = r, this.H3e.RefreshByData(r), this.C2t(this.qte / this.BY))
    }
    GetRewardItemByIndex(t) {
        return this.H3e.GetItemByIndex(t)
    }
    g2t() {
        for (const t of this.H3e.GetLayoutItemList()) t.RefreshSelf()
    }
    sqe(i) {
        let e = -1;
        for (let t = 0; t < this.avt.length; t++)
            if (this.avt[t].RewardId === i) {
                e = t;
                break
            } e < 0 || this.H3e.GetLayoutItemList()[e].RefreshSelf()
    }
    f2t(t) {
        var i;
        0 !== this.s2t.length && (i = this.s2t[0])[0] <= t && (this.sqe(i[1]), this.s2t.shift())
    }
    async Fop(i) {
        let e = -1;
        for (let t = 0; t < this.avt.length; t++)
            if (this.avt[t].RewardId === i) {
                e = t;
                break
            } var t;
        e < 0 || (t = this.H3e.GetLayoutItemList()[e]) && t.GetRootItem()?.IsValid() && (await t.PlayRewardAnimAsync(), t.RefreshSelf())
    }
    async Nop(t) {
        t = t.map(async t => this.Fop(t));
        await Promise.all(t)
    }
    Oop(t) {
        var i = new UiAsyncTask_1.UiAsyncTask("Reward", async () => {
            await this.Nop(t)
        });
        this.RunAsyncTask(i)
    }
    OnTickRefresh(t) {
        this.r2t && (this.n2t += t * TimeUtil_1.TimeUtil.Millisecond, t = 1 < this.n2t / PROGRESS_ANIMATE_TIME ? 1 : this.n2t / PROGRESS_ANIMATE_TIME, this.qte = MathUtils_1.MathUtils.Lerp(this.o2t, this.i2t, t), t = this.qte / this.BY, this.f2t(this.qte), this.C2t(t), this.qte === this.i2t) && this.p2t()
    }
    C2t(t) {
        for (const i of this.H3e.GetLayoutItemList()) i.RefreshProgress(t)
    }
    v2t(t) {
        this.i2t = t, this.o2t = this.qte, this.n2t = 0, this.r2t = !0
    }
    p2t() {
        this.r2t = !1, this.qte = this.i2t;
        var t = MathUtils_1.MathUtils.Clamp(this.i2t / this.BY, 0, 1);
        this.g2t(), this.C2t(t)
    }
    RefreshProgressBarDynamic(e) {
        var t;
        e <= this.qte || (this.r2t && this.p2t(), t = ModelManager_1.ModelManager.DailyActivityModel.DailyActivityGoalMap, this.s2t = [], t.forEach((t, i) => {
            this.qte < t.Goal && t.Goal <= e && this.s2t.push([t.Goal, i])
        }), this.v2t(e))
    }
}
exports.DailyActivityRewardPanel = DailyActivityRewardPanel;
//# sourceMappingURL=DailyActivityRewardPanel.js.map