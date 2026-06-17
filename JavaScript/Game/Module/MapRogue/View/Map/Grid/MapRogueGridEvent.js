"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapRogueGridEvent = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    SPECIAL_NIAGARA_PATH =
    "/Game/Aki/Effect/UI/Niagaras/RouGe/NS_Fx_LGUI_RouGeStar_Start_Color.NS_Fx_LGUI_RouGeStar_Start_Color",
    NORMAL_NIAGARA_PATH = "/Game/Aki/Effect/UI/Niagaras/RouGe/NS_Fx_LGUI_RouGeStar_Start.NS_Fx_LGUI_RouGeStar_Start",
    SPECIAL_SPRITE_PATH = "/Game/Aki/UI/UIResources/UiRogue/Atlas/RogueMap/SP_EventVfx2.SP_EventVfx2",
    NORMAL_SPRITE_PATH = "/Game/Aki/UI/UIResources/UiRogue/Atlas/RogueMap/SP_EventVfx1.SP_EventVfx1",
    SPECIAL_NIAGARA_COLOR = "FFFFFFFF",
    STAR_MAX_COUNT = 3,
    LOW_LEVEL_COLOR = "c25757",
    SKIP_LEVEL_COLOR = "5cc35e",
    starSpriteMap = new Map([
        [1, "/Game/Aki/UI/UIResources/UiRogue/Atlas/RogueMap/SP_EventStar1.SP_EventStar1"],
        [2, "/Game/Aki/UI/UIResources/UiRogue/Atlas/RogueMap/SP_EventStar2.SP_EventStar2"],
        [3, "/Game/Aki/UI/UIResources/UiRogue/Atlas/RogueMap/SP_EventStar3.SP_EventStar3"]
    ]);
class MapRogueGridEvent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.WN1 = -1, this.LevelSequencePlayer = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UINiagara],
            [1, UE.UITexture],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIText]
        ]
    }
    OnStart() {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    async OnHideAsyncImplementImplement() {
        var e;
        this.Pe && ConfigManager_1.ConfigManager.MapRogueConfig.GetGlobalParamConfig()
            .EventDisappearEventType.includes(this.Pe.EventType) && (e = new CustomPromise_1.CustomPromise,
                await this.LevelSequencePlayer.PlaySequenceAsync("EventComplete", e))
    }
    Refresh(e) {
        var t;
        this.WN1 !== e.GridEventId && (this.Pe = e, this.WN1 = e.GridEventId, e = ConfigManager_1.ConfigManager
            .MapRogueConfig.GetGridEventConfigById(e.GridEventId)) && (t = ConfigManager_1.ConfigManager
            .MapRogueConfig.GetRogueResEventCueByType(e.Fx)) && (t.IsSpecial ? this.n91() : this.s91(t
                .FxColor, t.SpriteColor), this.SetTextureShowUntilLoaded(t.IconPath, this.GetTexture(1)),
            this.aqe(0 < e.Star, e.Star), this.RefreshLv())
    }
    n91() {
        const e = this.GetSprite(2),
            t = this.GetSprite(3);
        var i = this.GetUiNiagara(0);
        this.SetNiagaraSystemByPath(SPECIAL_NIAGARA_PATH, i), i.ColorParameter.Get("Color")
            .Constant = UE.LinearColor.FromSRGBColor(UE.Color.FromHex(SPECIAL_NIAGARA_COLOR)), i.SetUIActive(!
            0), this.SetSpriteByPath(SPECIAL_SPRITE_PATH, e, !1, void 0, () => {
                e.SetUIActive(!0)
            }), this.SetSpriteByPath(SPECIAL_SPRITE_PATH, t, !1, void 0, () => {
                t.SetUIActive(!0)
            })
    }
    s91(e, t) {
        var i = this.GetSprite(2),
            s = this.GetSprite(3),
            a = this.GetUiNiagara(0),
            _ = !StringUtils_1.StringUtils.IsEmpty(e),
            e = (_ && (this.SetNiagaraSystemByPath(NORMAL_NIAGARA_PATH, a), a.ColorParameter.Get("Color")
                    .Constant = UE.LinearColor.FromSRGBColor(UE.Color.FromHex(e))), a.SetUIActive(_), !
                StringUtils_1.StringUtils.IsEmpty(t));
        e && (this.SetSpriteByPath(NORMAL_SPRITE_PATH, i, !1), this.SetSpriteByPath(NORMAL_SPRITE_PATH, s, !1),
                i.SetColor(UE.Color.FromHex(t)), s.SetColor(UE.Color.FromHex(t))), i.SetUIActive(e), s
            .SetUIActive(e)
    }
    aqe(e, t) {
        var i = this.GetSprite(4);
        e && (t = Math.min(STAR_MAX_COUNT, t), this.SetSpriteByPath(starSpriteMap.get(t), i, !1)), i
            .SetUIActive(e)
    }
    sUu(e, t, i, s) {
        this.GetItem(5)
            .SetUIActive(e), e && (this.GetText(6)
                .SetChangeColor(i, UE.Color.FromHex(s)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6),
                    "RogueRes_MapPointLvl", t))
    }
    RefreshLv(e = !0) {
        var t;
        this.Pe && ((t = ModelManager_1.ModelManager.MapRogueModel.GameInfo)
            .IsOverEventRecommendLv(this.Pe.GridIndex) ? t.IsGridCanSkipBattle(this.Pe.GridIndex) ? this
            .sUu(0 < this.Pe.Lv && e, this.Pe.Lv, !0, SKIP_LEVEL_COLOR) : this.sUu(0 < this.Pe.Lv && e, this
                .Pe.Lv, !1, SKIP_LEVEL_COLOR) : this.sUu(0 < this.Pe.Lv && e, this.Pe.Lv, !0,
                LOW_LEVEL_COLOR))
    }
    SetVision(e) {
        this.SetActive(e)
    }
}
exports.MapRogueGridEvent = MapRogueGridEvent;
//# sourceMappingURL=MapRogueGridEvent.js.map
