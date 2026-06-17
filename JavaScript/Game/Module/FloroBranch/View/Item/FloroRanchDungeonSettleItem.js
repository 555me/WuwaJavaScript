"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchDungeonSettleItem = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    FloroRanchDungeonSettleRewardItem_1 = require("./FloroRanchDungeonSettleRewardItem");
class FloroRanchDungeonSettleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.H3e = void 0, this.vKu = void 0, this.Ucu = e => {
            "TagShow" === e && (this.vKu.q1u && new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(
                        4))
                    .PlayLevelSequenceByName("Start"), this.vKu.G1u && new LevelSequencePlayer_1
                    .LevelSequencePlayer(this.GetItem(6))
                    .PlayLevelSequenceByName("Start"), this.vKu.k1u) && new LevelSequencePlayer_1
                .LevelSequencePlayer(this.GetItem(10))
                .PlayLevelSequenceByName("Start")
        }, this.rOe = () => new FloroRanchDungeonSettleRewardItem_1.FloroRanchDungeonSettleRewardItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.SpineSkeletonAnimationComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIHorizontalLayout],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIText]
        ]
    }
    OnBeforeShow() {
        this.OnAddEventListener(), this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(12),
            this.rOe)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.Ucu)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.Ucu)
    }
    OnBeforeHide() {
        this.OnRemoveEventListener()
    }
    async RefreshAsync(e) {
        this.vKu = e, this.GetItem(4)
            .SetAlpha(0), this.GetItem(6)
            .SetAlpha(0), this.GetItem(10)
            .SetAlpha(0), this.GetText(3)
            .SetText(e.O1u.toString());
        var t, i, n = Number(MathUtils_1.MathUtils.LongToBigInt(e.kru)),
            n = (this.GetText(5)
                .SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(n)), Number(MathUtils_1
                    .MathUtils.LongToBigInt(e.F1u))),
            n = (this.GetText(7)
                .SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(n)), this.GetText(9)
                .SetText(e.B1u.toString()), ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCardData(e
                    .N1u)),
            n = (await this.SetSpineAssetByPath(n.GetSpineAtlas(), n.GetSpineData(), this.GetSpine(0)), this
                .GetSpine(0)
                .SetAnimation(0, "idle", !0), this.GetText(1)
                .ShowTextNew(n.GetName()), Number(MathUtils_1.MathUtils.LongToBigInt(e.V1u))),
            n = (this.GetText(2)
                .SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(n)), this.GetItem(11)
                .SetUIActive(0 < e.DS_.length), await this.H3e.RefreshByDataAsync(e.DS_), this.GetItem(4)
                .SetUIActive(e.q1u), this.GetItem(6)
                .SetUIActive(e.G1u), this.GetItem(10)
                .SetUIActive(e.k1u), e.Jdd),
            n = (n && "" !== n && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(n),
                ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData());
        n && (t = 1 === n.ActivityDataType, this.GetItem(13)
            .SetUIActive(t), this.GetItem(8)
            .SetUIActive(!t), t && ((t = e.eo0) + (i = e.to0) >= ModelManager_1.ModelManager
                .WeeklyChallengeModel.WeeklyMaxScore ? this.GetText(14)
                .ShowTextNew("WeeklyFarm_ScoreMax") : this.GetText(14)
                .SetText(t + i + "/" + ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyMaxScore
                    .toString())), this.GetText(15)
            .SetUIActive(!e.j1u && e.BSu && 1 === n.ActivityDataType))
    }
}
exports.FloroRanchDungeonSettleItem = FloroRanchDungeonSettleItem;
//# sourceMappingURL=FloroRanchDungeonSettleItem.js.map
