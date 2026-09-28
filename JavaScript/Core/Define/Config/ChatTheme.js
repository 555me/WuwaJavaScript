"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChatTheme = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ChatTheme
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {
        return this.id()
    }
    get QualityId()
    {
        return this.qualityid()
    }
    get ChatThemePathSmall()
    {
        return this.chatthemepathsmall()
    }
    get Name()
    {
        return this.name()
    }
    get Desc()
    {
        return this.desc()
    }
    get GetWay()
    {
        return this.getway()
    }
    get SortId()
    {
        return this.sortid()
    }
    get ItemAccess()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.itemaccessLength(); this.itemaccess, this)
    }
    get TogChatItemANml()
    {
        return this.togchatitemanml()
    }
    get TogChatItemAHold()
    {
        return this.togchatitemahold()
    }
    get TogChatItemAPress()
    {
        return this.togchatitemapress()
    }
    get TogChatItemASel()
    {
        return this.togchatitemasel()
    }
    get TogChatItemATextcol()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.togchatitematextcolLength(); this.togchatitematextcol, this)
    }
    get TogChatItemBNml()
    {
        return this.togchatitembnml()
    }
    get TogChatItemBHold()
    {
        return this.togchatitembhold()
    }
    get TogChatItemBPress()
    {
        return this.togchatitembpress()
    }
    get TogChatItemBSel()
    {
        return this.togchatitembsel()
    }
    get TogChatItemBTextcol()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.togchatitembtextcolLength(); this.togchatitembtextcol, this)
    }
    get TxtTitle1()
    {
        return this.txttitle1()
    }
    get TxtTitle2()
    {
        return this.txttitle2()
    }
    get TxtDescri()
    {
        return this.txtdescri()
    }
    get TxtGroup()
    {
        return this.txtgroup()
    }
    get TxtFilter()
    {
        return this.txtfilter()
    }
    get BgTitle1()
    {
        return this.bgtitle1()
    }
    get PrefabTitle1()
    {
        return this.prefabtitle1()
    }
    get BgTitle2()
    {
        return this.bgtitle2()
    }
    get PrefabTitle2()
    {
        return this.prefabtitle2()
    }
    get BgTitleSmall1()
    {
        return this.bgtitlesmall1()
    }
    get PrefabTitleSmall1()
    {
        return this.prefabtitlesmall1()
    }
    get BgTitleSmall2()
    {
        return this.bgtitlesmall2()
    }
    get PrefabTitleSmall2()
    {
        return this.prefabtitlesmall2()
    }
    get BgFilterNml()
    {
        return this.bgfilternml()
    }
    get BgFilterHold()
    {
        return this.bgfilterhold()
    }
    get BgFilterPress()
    {
        return this.bgfilterpress()
    }
    get BgLeftChat()
    {
        return this.bgleftchat()
    }
    get PrefabLeftChat()
    {
        return this.prefableftchat()
    }
    get BgBlankChat()
    {
        return this.bgblankchat()
    }
    get PrefabBlankChat()
    {
        return this.prefabblankchat()
    }
    get BgSelected()
    {
        return this.bgselected()
    }
    get BgGroupChat()
    {
        return this.bggroupchat()
    }
    get BgName()
    {
        return this.bgname()
    }
    get BgDescri()
    {
        return this.bgdescri()
    }
    get BgRightBig()
    {
        return this.bgrightbig()
    }
    get BgRightBigPrefab()
    {
        return this.bgrightbigprefab()
    }
    get Icon()
    {
        return this.icon()
    }
    get IconMiddle()
    {
        return this.iconmiddle()
    }
    get IconSmall()
    {
        return this.iconsmall()
    }
    get TypeDescription()
    {
        return this.typedescription()
    }
    get AttributesDescription()
    {
        return this.attributesdescription()
    }
    get BgDescription()
    {
        return this.bgdescription()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsChatTheme(t, i)
    {
        return (i || new ChatTheme).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    qualityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    chatthemepathsmall(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    getway(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetItemaccessAt(t)
    {
        return this.itemaccess(t)
    }
    itemaccess(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    itemaccessLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    itemaccessArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    togchatitemanml(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    togchatitemahold(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    togchatitemapress(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    togchatitemasel(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetTogchatitematextcolAt(t)
    {
        return this.togchatitematextcol(t)
    }
    togchatitematextcol(t, i)
    {
        var s = this.J7.__offset(this.z7, 28);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    togchatitematextcolLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    togchatitembnml(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    togchatitembhold(t)
    {
        var i = this.J7.__offset(this.z7, 32);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    togchatitembpress(t)
    {
        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    togchatitembsel(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetTogchatitembtextcolAt(t)
    {
        return this.togchatitembtextcol(t)
    }
    togchatitembtextcol(t, i)
    {
        var s = this.J7.__offset(this.z7, 38);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    togchatitembtextcolLength()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    txttitle1(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    txttitle2(t)
    {
        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    txtdescri(t)
    {
        var i = this.J7.__offset(this.z7, 44);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    txtgroup(t)
    {
        var i = this.J7.__offset(this.z7, 46);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    txtfilter(t)
    {
        var i = this.J7.__offset(this.z7, 48);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgtitle1(t)
    {
        var i = this.J7.__offset(this.z7, 50);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    prefabtitle1(t)
    {
        var i = this.J7.__offset(this.z7, 52);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgtitle2(t)
    {
        var i = this.J7.__offset(this.z7, 54);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    prefabtitle2(t)
    {
        var i = this.J7.__offset(this.z7, 56);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgtitlesmall1(t)
    {
        var i = this.J7.__offset(this.z7, 58);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    prefabtitlesmall1(t)
    {
        var i = this.J7.__offset(this.z7, 60);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgtitlesmall2(t)
    {
        var i = this.J7.__offset(this.z7, 62);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    prefabtitlesmall2(t)
    {
        var i = this.J7.__offset(this.z7, 64);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgfilternml(t)
    {
        var i = this.J7.__offset(this.z7, 66);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgfilterhold(t)
    {
        var i = this.J7.__offset(this.z7, 68);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgfilterpress(t)
    {
        var i = this.J7.__offset(this.z7, 70);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgleftchat(t)
    {
        var i = this.J7.__offset(this.z7, 72);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    prefableftchat(t)
    {
        var i = this.J7.__offset(this.z7, 74);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgblankchat(t)
    {
        var i = this.J7.__offset(this.z7, 76);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    prefabblankchat(t)
    {
        var i = this.J7.__offset(this.z7, 78);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgselected(t)
    {
        var i = this.J7.__offset(this.z7, 80);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bggroupchat(t)
    {
        var i = this.J7.__offset(this.z7, 82);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgname(t)
    {
        var i = this.J7.__offset(this.z7, 84);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgdescri(t)
    {
        var i = this.J7.__offset(this.z7, 86);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgrightbig(t)
    {
        var i = this.J7.__offset(this.z7, 88);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgrightbigprefab(t)
    {
        var i = this.J7.__offset(this.z7, 90);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 92);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconmiddle(t)
    {
        var i = this.J7.__offset(this.z7, 94);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconsmall(t)
    {
        var i = this.J7.__offset(this.z7, 96);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    typedescription(t)
    {
        var i = this.J7.__offset(this.z7, 98);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    attributesdescription(t)
    {
        var i = this.J7.__offset(this.z7, 100);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgdescription(t)
    {
        var i = this.J7.__offset(this.z7, 102);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.ChatTheme = ChatTheme;
//# sourceMappingURL=ChatTheme.js.map
