"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BlackScreenTextView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../Util/LguiUtil");
FloatingSubtitleLanguageUtil_1 = require("./FloatingSubtitleLanguageUtil");
class TextPanel extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    SetText(e)
    {
        var t = this.GetText(0);
        t?.SetText(e), FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.ApplySpaceMark(t)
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
        t = (this.XZi(e.AudioEvent), new CustomPromise_1.CustomPromise);
        await this.SPe?.PlaySequenceAsync(e.StartAnimName, t, !0)
    }
    OnBeforeDestroy()
    {
        this.Q2c()
    }
    async gCt(e)
    {
        var t = e.Text ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Text) ?? "" : "";
        i = this.GetText(0);
        n = this.GetLayoutBase(1);
        o = this.GetItem(2);
        s = this.GetItem(3);
        if (o.SetUIActive(!1); s.SetUIActive(!1); e.StartAnimName === IAction_1.EBlackScreenWhiteTextStartAnimName.Start02)
        {
            var a = new Array;
            const l = t.split("\n").filter(e => 0 < e.length);
            if (LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.CHS || LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.CHT || LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.JAPANESE_ISO639_1 || LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.KOREAN_ISO639_1)
                for (let e = l.length - 1; 0 <= e; e--)
                {
                    var r = e % 2 == 0 ? s : o;
                    r = LguiUtil_1.LguiUtil.DuplicateActor(r.GetOwner(), n.RootUIComp);
                    const _ = new TextPanel;
                    m = e;
                    a.push(_.CreateByActorAsync(r).then(() =>
                    {
                        _.SetText(l[m]);
                        _.Show()
                    }))
                }
            else
                for (let e = 0; e < l.length; e++)
                {
                    var u = e % 2 == 1 ? s : o;
                    u = LguiUtil_1.LguiUtil.DuplicateActor(u.GetOwner(), n.RootUIComp);
                    const g = new TextPanel;
                    c = e;
                    a.push(g.CreateByActorAsync(u).then(() =>
                    {
                        g.SetText(l[c]);
                        g.Show()
                    }))
                }
            await Promise.all(a)
        }
        else i.SetText(t), FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.ApplySpaceMark(i)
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
