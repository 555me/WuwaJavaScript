"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingGameTipsPopView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    INTERVAL_TIME = 250;
class GolemHackingGameTipsPopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.GridList = [], this.TimerHandle = void 0, this.J2i = () => {
            this.TimerHandle && (this.TimerHandle.Valid() && TimerSystem_1.TimerSystem.Remove(this
                .TimerHandle), this.TimerHandle = void 0), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.J2i]
        ]
    }
    async OnBeforeStartAsync() {
        this.GetText(1)
            ?.ShowTextNew("IntrusionProtocol_ReminderTips");
        var i = this.OpenParam,
            t = [],
            s = this.GetItem(3);
        for (const r of i) {
            var e = this.GetItem(2),
                e = LguiUtil_1.LguiUtil.CopyItem(s, e),
                h = new GolemHackingTipsPopGrid(r);
            this.GridList.push(h), t.push(h.CreateThenShowByActorAsync(e.GetOwner()))
        }
        await Promise.all(t), s.SetUIActive(!1)
    }
    OnAfterShow() {
        var i = 2e3 + this.GridList.length * INTERVAL_TIME;
        for (let i = 0; i < this.GridList.length; i++) this.GridList[i].PlayAnim(i);
        this.TimerHandle = TimerSystem_1.TimerSystem.Forever(() => {
            for (let i = 0; i < this.GridList.length; i++) this.GridList[i].PlayAnim(i)
        }, i)
    }
}
exports.GolemHackingGameTipsPopView = GolemHackingGameTipsPopView;
const PIXEL_OFFSET = 60,
    GRID_WIDTH = 135;
class GolemHackingTipsPopGrid extends UiPanelBase_1.UiPanelBase {
    constructor(i) {
        super(), this.Code = "", this.Index = 0, this.NextIndex = -1, this.Position = Vector_1.Vector.Create(0,
                0, 0), this.Size = 0, this.$pt = void 0, this.EH1 = void 0, this.Code = i.Code, this.Index = i
            .Index, this.NextIndex = i.NextIndex, this.Position.X = i.PosX, this.Position.Y = i.PosY, this
            .Position.Z = i.PosZ, this.Size = i.Size
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIText]
        ]
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.GetText(5)
            ?.SetText(this.Code), this.GetRootItem()
            .SetLGUISpaceAbsolutePosition(this.Position.ToUeVectorOld()), this.InitLine()
    }
    OnBeforeDestroy() {
        this.YN1(), this.$pt?.Clear(), this.$pt = void 0
    }
    YN1() {
        this.EH1 && (this.EH1.Valid() && TimerSystem_1.TimerSystem.Remove(this.EH1), this.EH1 = void 0)
    }
    PlayAnim(i) {
        this.YN1();
        i *= INTERVAL_TIME;
        0 == i ? this.$pt?.PlayOrReplaySequenceByName("Notice") : this.EH1 = TimerSystem_1.TimerSystem.Delay(
        () => {
                this.$pt?.PlayOrReplaySequenceByName("Notice")
            }, i)
    }
    InitLine() {
        var i, t, s; - 1 !== this.NextIndex && (s = this.Index % this.Size, i = Math.floor(this.Index / this
                .Size), t = this.NextIndex % this.Size, i = Math.floor(this.NextIndex / this.Size) - i, t =
            t - s, this.GetSprite(1)
            ?.SetUIActive(0 < i), this.GetSprite(0)
            ?.SetUIActive(i < 0), this.GetSprite(3)
            ?.SetUIActive(0 < t), this.GetSprite(2)
            ?.SetUIActive(t < 0), 0 < t ? (s = GRID_WIDTH * (t - 1) + PIXEL_OFFSET, this.GetSprite(3)
                ?.SetWidth(s)) : t < 0 && (s = GRID_WIDTH * (-t - 1) + PIXEL_OFFSET, this.GetSprite(2)
                ?.SetWidth(s)), 0 < i ? (t = GRID_WIDTH * (i - 1) + PIXEL_OFFSET, this.GetSprite(1)
                ?.SetWidth(t)) : i < 0 && (s = GRID_WIDTH * (-i - 1) + PIXEL_OFFSET, this.GetSprite(0)
                ?.SetWidth(s)))
    }
}
//# sourceMappingURL=GolemHackingGameTipsPopView.js.map
