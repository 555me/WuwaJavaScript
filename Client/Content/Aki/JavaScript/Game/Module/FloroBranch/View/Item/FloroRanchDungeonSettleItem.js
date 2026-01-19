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
            "TagShow" === e && (this.vKu.q1u && new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(4)).PlayLevelSequenceByName("Start"), this.vKu.G1u && new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(6)).PlayLevelSequenceByName("Start"), this.vKu.k1u) && new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(9)).PlayLevelSequenceByName("Start")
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
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIHorizontalLayout]
        ]
    }
    OnBeforeShow() {
        this.OnAddEventListener(), this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11), this.rOe)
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
        this.vKu = e, this.GetItem(4).SetAlpha(0), this.GetItem(6).SetAlpha(0), this.GetItem(9).SetAlpha(0), this.GetText(3).SetText(e.O1u.toString());
        var t = Number(MathUtils_1.MathUtils.LongToBigInt(e.kru)),
            t = (this.GetText(5).SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(t)), Number(MathUtils_1.MathUtils.LongToBigInt(e.F1u)));
        this.GetText(7).SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(t)), this.GetText(8).SetText(e.B1u.toString());
        t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().GetFloroRanchCardData(e.N1u), await this.SetSpineAssetByPath(t.GetSpineAtlas(), t.GetSpineData(), this.GetSpine(0)), this.GetSpine(0).SetAnimation(0, "idle", !0), this.GetText(1).ShowTextNew(t.GetName()), t = Number(MathUtils_1.MathUtils.LongToBigInt(e.V1u)), this.GetText(2).SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(t)), this.GetItem(10).SetUIActive(0 < e.DS_.length), await this.H3e.RefreshByDataAsync(e.DS_), this.GetItem(4).SetUIActive(e.q1u), this.GetItem(6).SetUIActive(e.G1u), this.GetItem(9).SetUIActive(e.k1u), t = e.Jdd;
        t && "" !== t && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(t)
    }
}
exports.FloroRanchDungeonSettleItem = FloroRanchDungeonSettleItem;
//# sourceMappingURL=FloroRanchDungeonSettleItem.js.map