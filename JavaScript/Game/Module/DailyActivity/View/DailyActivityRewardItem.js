"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DailyActivityRewardItem = exports.DailyActivityRewardData = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    DailyActivityDefine_1 = require("../DailyActivityDefine");
class DailyActivityRewardData {
    constructor(t, i, e) {
        this.MaxIndex = 0, this.Progress = 0, this.RewardId = 0, this.RewardId = t, this.Progress = i, this
            .MaxIndex = e
    }
}
exports.DailyActivityRewardData = DailyActivityRewardData;
class DailyActivityRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CJs = void 0, this.qsi = void 0, this.Pe = void 0, this.DailyActiveState =
            void 0, this.RewardRequestDelegate = void 0, this.DataAdapter = void 0, this
            .ShowRewardPopupDelegate = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.CJs = this.GetSprite(0), this.qsi = new DailyActivityRewardItemContent, this.qsi
            .RewardRequestDelegate = this.RewardRequestDelegate, this.qsi.DataAdapter = this.DataAdapter,
            await this.qsi.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())
    }
    Refresh(t, i, e) {
        var s = t.Progress,
            r = (e + 1) / t.MaxIndex,
            h = e / t.MaxIndex;
        r <= s ? this.CJs.SetFillAmount(1) : this.CJs.SetFillAmount(0 < (s = s - h) ? s / (r - h) : 0), this
            .Pe = t, this.qsi.Refresh(t.RewardId, i, e), this.DailyActiveState = this.qsi.DailyActiveState
    }
    RefreshProgress(t) {
        this.Pe.Progress = t, this.RefreshSelf()
    }
    RefreshSelf() {
        this.Refresh(this.Pe, !1, this.GridIndex)
    }
    async PlayRewardAnimAsync() {
        await this.qsi?.PlayRewardAnimAsync()
    }
}
exports.DailyActivityRewardItem = DailyActivityRewardItem;
class DailyActivityRewardItemContent extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Jkt = 0, this.DailyActiveState = void 0, this.SPe = void 0, this
            .RewardRequestDelegate = void 0, this.DataAdapter = void 0, this.zkt = () => {
                switch (this.DailyActiveState) {
                    case 2:
                        this.Zkt(!1);
                        break;
                    case 1:
                        this.RewardRequestDelegate?.();
                        break;
                    case 3:
                        this.Zkt(!0)
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UINiagara],
            [7, UE.UINiagara],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.zkt]
        ]
    }
    OnStart() {
        this.GetUiNiagara(6)
            .SetAlpha(0), this.GetUiNiagara(7)
            .SetUIActive(!1), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {}
    Refresh(t, i, e) {
        this.Jkt = t;
        t = this.DataAdapter?.GoalMap.get(this.Jkt);
        t && (this.SetRewardGoalValue(t.Goal), this.DailyActiveState !== t.State ? this.RefreshRewardState(t
                .State, void 0 === this.DailyActiveState) : 3 === this.DailyActiveState && this
            .GetUiNiagara(7)
            .SetUIActive(!1), this.gje(e))
    }
    gje(t) {
        var t = t === (this.DataAdapter?.GoalMap.size ?? 0) - 1,
            i = this.GetItem(9),
            e = this.GetItem(10);
        i.SetUIActive(!t), e.SetUIActive(t)
    }
    RefreshSelf() {
        this.Refresh(this.Jkt, !1, 0)
    }
    async PlayRewardAnimAsync() {
        await this.SPe?.PlaySequenceAsync("Revieved", new CustomPromise_1.CustomPromise)
    }
    SetRewardGoalValue(t) {
        this.GetText(0)
            .SetText(t.toString())
    }
    RefreshRewardState(i, t) {
        var e = [this.GetSprite(4), this.GetSprite(2), this.GetSprite(3)];
        for (let t = 0; t < e.length; t++) e[t].SetUIActive(t + 1 === i);
        this.GetItem(8)
            .SetUIActive(1 === i);
        this.GetUiNiagara(6)
            .SetAlpha(1 === i ? 1 : 0);
        var s = this.GetUiNiagara(7),
            s = (3 !== i || t ? (s.SetUIActive(!1), s.Deactivate()) : (s.SetUIActive(!0), s.ActivateSystem(!0)),
                1 !== i || t || this.SPe.PlayLevelSequenceByName("Activate"), 2 === i ? DailyActivityDefine_1
                .REWARD_BACKGROUND_COLOR_UNFINISHED : DailyActivityDefine_1.REWARD_BACKGROUND_COLOR_FINISHED),
            t = UE.Color.FromHex(s);
        this.GetSprite(5)
            .SetColor(t), this.GetText(0)
            .SetChangeColor(2 !== i, this.GetText(0)
                .changeColor), this.DailyActiveState = i
    }
    Zkt(t) {
        var i = [];
        for (const r of this.DataAdapter?.GetRewardById(this.Jkt) ?? []) {
            var e = {
                Id: r[0].ItemId,
                Num: r[1],
                Received: t,
                IsDoubleRewardVisible: ModelManager_1.ModelManager.DailyActivityModel
                    .ShouldShowLivenessRewardDoubleTag(r[0].ItemId)
            };
            i.push(e)
        }
        var s = {
            RewardLists: i,
            MountItem: this.GetButton(1)
                .RootUIComp,
            PosBias: new UE.Vector(0, 30, 0)
        };
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityRewardPopUp, s)
    }
}
//# sourceMappingURL=DailyActivityRewardItem.js.map
