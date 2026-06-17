"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MovieModeUtil = void 0;
class MovieModeUtil {
    static ApplyAspectOffsetToUi(t, e, s) {
        s && e ? (e = s.Offset, s = s.IsWidthBlend, e = this.VKe(t.OriginalOffset, s, e, t.OffsetWidthDirection, t
            .OffsetHeightDirection), s ? t.UiItem.SetAnchorOffsetX(e) : t.UiItem.SetAnchorOffsetY(e)) : (t
            .UiItem.SetAnchorOffsetX(t.OriginalOffset.X), t.UiItem.SetAnchorOffsetY(t.OriginalOffset.Y))
    }
    static VKe(t, e, s, i, o) {
        return (e ? t.X : t.Y) + (e ? i * s : o * s)
    }
}
exports.MovieModeUtil = MovieModeUtil;
//# sourceMappingURL=MovieModeUtil.js.map
