"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TuningStandGridEndItem = void 0;
const UE = require("ue"),
    IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LongPressButtonItem_1 = require("../../../Module/Common/Button/LongPressButtonItem"),
    LevelSequencePlayer_1 = require("../../../Module/Common/LevelSequencePlayer"),
    TuningStandDefine_1 = require("../TuningStandDefine"),
    TuningStandGridBase_1 = require("./TuningStandGridBase");
class TuningStandGridEndItem extends TuningStandGridBase_1.TuningStandGridBase {
    constructor() {
        super(...arguments), this.jAe = void 0, this.SequencePlayer = void 0, this.QFu = void 0, this.KFu =
            void 0, this.XFu = void 0, this.YFu = void 0, this.OnToggleHover = () => {
                var i = ModelManager_1.ModelManager.TuningStandModel.OnHover(this.Data);
                2 === i ? (this.GetItem(8)
                        ?.SetUIActive(!0), ModelManager_1.ModelManager.TuningStandModel.TryStartBubbleFlow(
                            IAction_1.ETuningStandBubbleTriggerType.InvalidLink)) : 1 === i && this
                    .OnRefreshGrid()
            }, this.OnToggleUnHover = () => {
                this.GetItem(8)
                    ?.SetUIActive(!1)
            }, this.OnTogglePress = () => {}, this.OnToggleRelease = () => {
                this.GetItem(8)
                    ?.SetUIActive(!1), ModelManager_1.ModelManager.TuningStandModel.OnRelease(this.Data)
            }, this.OnToggleCancel = () => {
                this.GetItem(8)
                    ?.SetUIActive(!1), ModelManager_1.ModelManager.TuningStandModel.OnRelease(this.Data)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIExtendToggle],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [];
        this.QFu = new TuningStandGridBase_1.TuningStandGridLine, this.KFu = new TuningStandGridBase_1
            .TuningStandGridLine, this.XFu = new TuningStandGridBase_1.TuningStandGridLine, this.YFu =
            new TuningStandGridBase_1.TuningStandGridLine, i.push(this.QFu.CreateByActorAsync(this.GetItem(10)
                .GetOwner())), i.push(this.KFu.CreateByActorAsync(this.GetItem(11)
                .GetOwner())), i.push(this.XFu.CreateByActorAsync(this.GetItem(12)
                .GetOwner())), i.push(this.YFu.CreateByActorAsync(this.GetItem(13)
                .GetOwner())), await Promise.all(i), this.QFu.SetUiActive(!0), this.KFu.SetUiActive(!0), this
            .XFu.SetUiActive(!0), this.YFu.SetUiActive(!0), this.QFu.Refresh(!1), this.KFu.Refresh(!1), this.XFu
            .Refresh(!1), this.YFu.Refresh(!1)
    }
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetItem(5)
            .SetUIActive(!1), this.GetItem(7)
            .SetUIActive(!1), this.InitLongPress(), this.InitGrid()
    }
    OnBeforeDestroy() {
        this.QFu = void 0, this.KFu = void 0, this.XFu = void 0, this.YFu = void 0
    }
    OnResetGrid() {
        this.ujc(), this.ZBu(), this.qPu()
    }
    InitGrid() {
        var i, t = TuningStandDefine_1.gridSpriteMap.get(this.GridType);
        t && (this.CurSelected = !1, i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t[0]),
            this.SetSpriteByPath(i, this.GetSprite(1), !1), this.SetSpriteByPath(i, this.GetSprite(3), !1),
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t[2]), this.SetSpriteByPath(
                i, this.GetSprite(4), !1), i = ConfigManager_1.ConfigManager.UiResourceConfig
            .GetResourcePath(t[1]), this.SetSpriteByPath(i, this.GetSprite(6), !1), t = this.Data.GridType,
            this.GetItem(2)
            ?.SetUIActive(t === IAction_1.ETuningStandGridType.End1), this.GetItem(0)
            ?.SetUIActive(t === IAction_1.ETuningStandGridType.End2), this.OnRefreshGrid())
    }
    OnRefreshGrid() {
        var i = this.Data.GetCurGridState()
            .State;
        this.qPu(), 0 === i ? this.CurSelected && (this.CurSelected = !1, this.ZBu(), this.SequencePlayer
            ?.PlayLevelSequenceByName("Move")) : this.CurSelected || (this.CurSelected = !0, this.ZBu(),
            this.SequencePlayer?.PlayLevelSequenceByName("Select"))
    }
    InitLongPress() {
        this.jAe = new LongPressButtonItem_1.LongPressButtonItem(void 0, 1, void 0), this.jAe.Initialize(this
                .GetExtendToggle(9), void 0, this.OnTogglePress, this.OnToggleRelease, this.OnToggleCancel),
            this.GetExtendToggle(9)
            .OnHover.Add(this.OnToggleHover), this.GetExtendToggle(9)
            .OnUnHover.Add(this.OnToggleUnHover)
    }
    ZBu() {
        this.SequencePlayer?.IsPlayingSequence("Move") && this.SequencePlayer.StopSequenceByKey("Move"), this
            .SequencePlayer?.IsPlayingSequence("Select") && this.SequencePlayer.StopSequenceByKey("Select")
    }
    PlayInAnim(i) {
        this.SequencePlayer?.PlayOrReplaySequenceByName("In", !0, i / 10 + 1)
    }
    qPu() {
        var i = this.GetPrevDirection();
        this.QFu.Refresh(0 === i, this.Data.GetCurGridState()
            .State), this.KFu.Refresh(1 === i, this.Data.GetCurGridState()
            .State), this.XFu.Refresh(2 === i, this.Data.GetCurGridState()
            .State), this.YFu.Refresh(3 === i, this.Data.GetCurGridState()
            .State)
    }
    ujc() {
        this.QFu.HideLine(), this.KFu.HideLine(), this.XFu.HideLine(), this.YFu.HideLine()
    }
    StartRevolving() {
        this.QFu.Refresh(!1, this.Data.GetCurGridState()
            .State), this.KFu.Refresh(!1, this.Data.GetCurGridState()
            .State), this.XFu.Refresh(!1, this.Data.GetCurGridState()
            .State), this.YFu.Refresh(!1, this.Data.GetCurGridState()
            .State)
    }
}
exports.TuningStandGridEndItem = TuningStandGridEndItem;
//# sourceMappingURL=TuningStandGridEndItem.js.map
