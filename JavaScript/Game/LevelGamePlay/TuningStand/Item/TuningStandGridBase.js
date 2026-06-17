"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TuningStandGridBase = exports.TuningStandGridLine = void 0;
const UE = require("ue");
LevelSequencePlayer_1 = require("../../../Module/Common/LevelSequencePlayer");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class TuningStandGridLine extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.LevelSequencePlayer = void 0;
        this.CurVisible = !1
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    OnStart()
    {

        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.GetItem(1)?.SetUIActive(!1);
        this.GetItem(0)?.SetUIActive(!1)
    }
    OnBeforeDestroy()
    {

        this.LevelSequencePlayer = void 0
    }
    Refresh(e; i = 0)
    {

        e && (this.GetItem(1)?.SetUIActive(1 === i); this.GetItem(0)?.SetUIActive(2 === i)), e && !this.CurVisible ? (this.CurVisible = !0; this.LevelSequencePlayer?.StopCurrentSequence(); this.LevelSequencePlayer?.PlayLevelSequenceByName("Start")) : !e && this.CurVisible && (this.CurVisible = !1; this.LevelSequencePlayer?.StopCurrentSequence(); this.LevelSequencePlayer?.PlayLevelSequenceByName("Close"))
    }
    HideLine()
    {

        this.CurVisible = !1;
        this.GetItem(1)?.SetUIActive(!1);
        this.GetItem(0)?.SetUIActive(!1)
    }
}
exports.TuningStandGridLine = TuningStandGridLine;
class TuningStandGridBase extends UiPanelBase_1.UiPanelBase
{

    constructor(e)
    {

        super();
        this.Data = e;
        this.GridType = void 0;
        this.CurSelected = !1;
        this.OnToggleHover = () =>
        {};
        this.OnToggleUnHover = () =>
        {};
        this.OnTogglePress = () =>
        {};
        this.OnToggleRelease = () =>
        {};
        this.OnToggleCancel = () =>
        {};
        this.GridType = e.GridType
    }
    OnRefreshGrid()
    {}
    OnResetGrid()
    {}
    ResetGrid(e)
    {

        this.Data = e;
        this.CurSelected = !1;
        this.OnResetGrid()
    }
    InitGrid()
    {}
    PlayInAnim(e)
    {}
    OnLinkMiss(e)
    {}
    GetPrevDirection()
    {

        var e = this.Data.GetCurGridState();
        i = this.Data.Index;
        return void 0 === e.Prev ? -1 : (e = e.Prev) === i - 1 ? 0 : e === i + 1 ? 1 : i < e ? 3 : 2
    }
    StartRevolving()
    {}
}
exports.TuningStandGridBase = TuningStandGridBase;
//# sourceMappingURL=TuningStandGridBase.js.map
