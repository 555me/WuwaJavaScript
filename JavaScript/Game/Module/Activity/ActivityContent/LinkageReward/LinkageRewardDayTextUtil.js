"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.applyLinkageRewardDayTextStyle = exports.applyLinkageRewardKeepMilestoneDayTextStyle = void 0;
const UE = require("ue");
LinkageRewardActivityDefine_1 = require("./LinkageRewardActivityDefine");

function tryGetUiTextTransition(e)
{

    e = e.GetOwner();
    if (e) return e.GetComponentByClass(UE.UITextTransition.StaticClass())
}

function setDayTextTransitionUniform(e, i)
{

    var t = e.TransitionInfo;
    for (const a of ["NormalTransition", "HighlightedTransition", "PressedTransition", "DisabledTransition"])
    {

        var n = t[a];
        n.FontColor = i;
        n.bSetFontColor = !0
    }
}

function setDayTextTransitionPending(e, i, t, n)
{

    e = e.TransitionInfo;
    e.NormalTransition.FontColor = i;
    e.NormalTransition.bSetFontColor = !0;
    e.HighlightedTransition.FontColor = t;
    e.HighlightedTransition.bSetFontColor = !0;
    e.PressedTransition.FontColor = n;
    e.PressedTransition.bSetFontColor = !0;
    e.DisabledTransition.FontColor = i;
    e.DisabledTransition.bSetFontColor = !0
}

function applyLinkageRewardKeepMilestoneDayTextStyle(e, i)
{

    if (e)
    {

        var t = LinkageRewardActivityDefine_1.linkageRewardDayTextColors;
        n = UE.Color.FromHex(t.PendingNormal);
        a = UE.Color.FromHex(t.PendingHover);
        r = UE.Color.FromHex(t.Locked);
        s = tryGetUiTextTransition(e);
        switch (i)
        {

            case 1:
                e.useChangeColor = !0, s && setDayTextTransitionPending(s, n, a, n);
                e.SetChangeColor(!0, n);
                e.SetColor(n);
                break;
            case 2:
            case 0:
                e.useChangeColor = !1, s && setDayTextTransitionUniform(s, r);
                e.SetChangeColor(!1, r);
                e.SetColor(r)
        }
    }
}

function applyLinkageRewardDayTextStyle(e, i)
{

    if (e)
    {

        var t = LinkageRewardActivityDefine_1.linkageRewardDayTextColors;
        n = UE.Color.FromHex(t.PendingNormal);
        a = UE.Color.FromHex(t.PendingHover);
        r = UE.Color.FromHex(t.Claimed);
        s = UE.Color.FromHex(t.Locked);
        o = tryGetUiTextTransition(e);
        switch (i)
        {

            case 1:
                e.useChangeColor = !0, o && setDayTextTransitionPending(o, n, a, n);
                e.SetChangeColor(!0, n);
                e.SetColor(n);
                break;
            case 2:
                e.useChangeColor = !1, o && setDayTextTransitionUniform(o, r);
                e.SetChangeColor(!1, r);
                e.SetColor(r);
                break;
            case 0:
                e.useChangeColor = !1, o && setDayTextTransitionUniform(o, s);
                e.SetChangeColor(!1, s);
                e.SetColor(s)
        }
    }
}
exports.applyLinkageRewardKeepMilestoneDayTextStyle = applyLinkageRewardKeepMilestoneDayTextStyle;
exports.applyLinkageRewardDayTextStyle = applyLinkageRewardDayTextStyle;
//# sourceMappingURL=LinkageRewardDayTextUtil.js.map
