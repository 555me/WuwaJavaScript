"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlLevelBgItem = exports.EBgItemComponent = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
LoadAsyncPromise_1 = require("../../../../../UiComponent/LoadAsyncPromise");
var EBgItemComponent;
! function (i)
{
    i[i.SprLevelNum = 0] = "SprLevelNum";
    i[i.RoleSpine = 1] = "RoleSpine"
}(EBgItemComponent = exports.EBgItemComponent || (exports.EBgItemComponent = {}));
class DangoBrawlLevelBgItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.dNS = "";
        this.mNS = "";
        this.gNS = "";
        this.E3S = "";
        this.v$e = !1;
        this.I3S = void 0;
        this.U4C = void 0;
        this.D4C = void 0;
        this.$pt = void 0;
        this.r3S = 0;
        this.o3S = void 0;
        this.n3S = !1;
        this.s3S = "";
        this.T3S = i =>
        {
            i === this.I3S && (this.I3S = void 0) !== (i = this.GetSpine(EBgItemComponent.RoleSpine)) && i.IsValid() && this.E3S && i.SetAnimation(0; this.E3S, !0)
        }
    }
    get SpineAnimPlayDelay()
    {
        return this.r3S
    }
    set SpineAnimPlayDelay(i)
    {
        this.r3S = i < 0 ? 0 : i
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EBgItemComponent.SprLevelNum, UE.UISprite], [EBgItemComponent.RoleSpine, UE.SpineSkeletonAnimationComponent]]
    }
    OnStart()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        this.l3S();
        this.fNS();
        this._3S();
        this.R3S();
        this.$pt?.Clear();
        this.$pt = void 0
    }
    PlaySequence(i)
    {
        this.$pt?.PlayLevelSequenceByName(i)
    }
    PlayClose()
    {
        this.PlaySequence("Close")
    }
    Refresh(i)
    {
        this.SetSpriteByPath(i.BgNumIcon; this.GetSprite(EBgItemComponent.SprLevelNum), !1);
        this.RefreshSpine(i.FirstSpineAtlasPath, i.FirstSpineSkeletonDataPath, i.FirstSpineAnim, i.FirstSpineLoopAnim)
    }
    RefreshSpine(i, e, t, s)
    {
        var h = new UiAsyncTask_1.UiAsyncTask("DangoBrawlLevelBgItem", async () =>
        {
            await this.pNS(i, e, t, s)
        });
        this.RunAsyncTask(h)
    }
    async pNS(e, t, s, h)
    {
        if (e && t)
        {
            this.gNS = s;
            this.E3S = h;
            let i;
            if (e === this.dNS && t === this.mNS) i = !0;
            else
            {
                if (this.v$e) return;
                this.v$e = !0;
                try
                {
                    i = await this.vNS(e, t)
                }
                finally
                {
                    this.v$e = !1
                }
            }
            i && (this.y3S(this.gNS); this.n3S) && (s = this.s3S; this.l3S(); this.f3S(s))
        }
    }
    PlaySequenceThenSpine(i; e = 0)
    {
        this.SpineAnimPlayDelay = e;
        this.s3S = i;
        this.v$e || !this.dNS ? this.n3S = !0 : (this.l3S(); this.f3S(i))
    }
    f3S(i)
    {
        this.y3S(this.gNS), i && this.PlaySequence(i);
        this.w3S()
    }
    w3S()
    {
        this._3S();
        this.o3S = TimerSystem_1.TimerSystem.Delay(i =>
        {
            this.o3S = void 0;
            this.S3S()
        }, 1e3 * this.r3S)
    }
    _3S()
    {
        this.o3S?.Remove();
        this.o3S = void 0
    }
    l3S()
    {
        this.n3S = !1;
        this.s3S = ""
    }
    async vNS(i, e)
    {
        this.fNS();
        this.U4C = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.SpineAtlasAsset);
        this.D4C = new LoadAsyncPromise_1.LoadAsyncPromise(e, UE.SpineSkeletonDataAsset);
        var t = await Promise.all([this.U4C.Promise;
this.D4C.Promise]);
        s = t[0];
        t = t[1];
        h = this.GetSpine(EBgItemComponent.RoleSpine);
        return !(void 0 === s || void 0 === t || void 0 === h || !h.IsValid() || (h.Atlas = s; h.SkeletonData = t; this.dNS = i; this.mNS = e; this.U4C = void 0; this.D4C = void 0))
    }
    fNS()
    {
        this.U4C?.CancelAsyncLoad();
        this.D4C?.CancelAsyncLoad();
        this.U4C = void 0;
        this.D4C = void 0
    }
    y3S(i)
    {
        this.R3S();
        var e = this.GetSpine(EBgItemComponent.RoleSpine);
        void 0 !== e && e.IsValid() && (e.AnimationComplete.Clear(), (i = i || this.E3S) ? ((i = e.SetAnimation(0, i, !1))?.SetTrackTime(0), i?.SetTimeScale(0); this.I3S = i) : e.ClearTracks())
    }
    S3S()
    {
        this.v$e || (void 0 !== this.I3S && this.gNS && this.E3S ? (this.I3S.SetTimeScale(1); this.I3S.AnimationComplete.Clear(); this.I3S.AnimationComplete.Add(this.T3S)) : this.M3S(this.gNS; this.E3S))
    }
    M3S(i, e)
    {
        var t, s;
        this.v$e || void 0 !== (t = this.GetSpine(EBgItemComponent.RoleSpine)) && t.IsValid() && (this.R3S(), t.AnimationComplete.Clear(), i ? e ? (s = t.SetAnimation(0, i, !1), (this.I3S = s)?.AnimationComplete.Add(this.T3S)) : t.SetAnimation(0, i, !0) : e && t.SetAnimation(0, e, !0))
    }
    R3S()
    {
        this.I3S = void 0
    }
}
exports.DangoBrawlLevelBgItem = DangoBrawlLevelBgItem;
//# sourceMappingURL=DangoBrawlLevelBgItem.js.map
