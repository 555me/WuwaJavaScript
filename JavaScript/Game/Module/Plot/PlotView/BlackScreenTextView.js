"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BlackScreenTextView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../Util/LguiUtil");
class TextPanel extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    SetText(e)
    {
        this.GetText(0)?.SetText(e)
    }
}
class BlackScreenTextView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.EFc = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.SPe = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UILayoutBase], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e = (this.RootActor?.GetComponentByClass(UE.UILangToPrefabComp.StaticClass()))?.GetRootItem();
        e = (e ? this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(e) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[BlackScreenText] 初始化LevelSequencePlayer失败"); this.OpenParam);
        await this.gCt(e)
    }
    async OnPlayingStartSequenceAsync()
    {
        var e = this.OpenParam;
        i = (this.XZi(e.AudioEvent), new CustomPromise_1.CustomPromise);
        await this.SPe?.PlaySequenceAsync(e.StartAnimName, i, !0)
    }
    OnBeforeDestroy()
    {
        this.Q2c()
    }
    async gCt(e)
    {
        var i = e.Text ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Text) ?? "" : "";
        t = this.GetText(0);
        s = this.GetLayoutBase(1);
        r = this.GetItem(2);
        o = this.GetItem(3);
        if (r.SetUIActive(!1); o.SetUIActive(!1); e.StartAnimName === IAction_1.EBlackScreenWhiteTextStartAnimName.Start02)
        {
            var n = new Array;
            const u = i.split("\n").filter(e => 0 < e.length);
            for (let e = u.length - 1; 0 <= e; e--)
            {
                var a = e % 2 == 0 ? o : r;
                a = LguiUtil_1.LguiUtil.DuplicateActor(a.GetOwner(), s.RootUIComp);
                const _ = new TextPanel;
                n.push(_.CreateByActorAsync(a).then(() =>
                {
                    _.SetText(u[e]);
                    _.Show()
                }))
            }
            await Promise.all(n)
        }
        else t.SetText(i)
    }
    XZi(e)
    {
        e && (e = (0, AudioSystem_1.parseAudioEventPath)(e)) && (this.EFc = AudioSystem_1.AudioSystem.PostEvent(e); this.EFc === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE) && Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[BlackScreenText] 音频播放失败", ["akEvent", e])
    }
    Q2c()
    {
        this.EFc !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.EFc, 0); this.EFc = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE)
    }
}
exports.BlackScreenTextView = BlackScreenTextView;
//# sourceMappingURL=BlackScreenTextView.js.map
