"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleLevelAttrListScrollItem = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleLevelAttrListScrollItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.SPe = void 0;
        this.mmf = "";
        this.pHe = () => !StringUtils_1.StringUtils.IsBlank(this.mmf);
        this.ToggleEvent = t =>
        {

            t = 1 === t;
            this.GetText(8).SetUIActive(t);
            this.GetItem(7).SetUIActive(t);
            t = t ? "Show" : "Hide";
            this.SPe && (this.SPe.StopCurrentSequence(); this.SPe.PlayLevelSequenceByName(t))
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIText], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText]];
        this.BtnBindInfo = [[0;
this.ToggleEvent]]
    }
    OnStart()
    {

        var t = this.GetExtendToggle(0);
        t.RootUIComp.SetUIActive(!0), t.CanExecuteChange.Unbind(), t.CanExecuteChange.Bind(this.pHe);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.GetItem(7).SetUIActive(!1)
    }
    OnBeforeDestroy()
    {

        this.SPe && (this.SPe.Clear(); this.SPe = void 0)
    }
    Refresh(r, t, i)
    {

        var s = ConfigManager_1.ConfigManager.MotorConfig.GetMotorAttrConfig(r.AttrId);
        if (s)
        {

            this.GetSprite(1).useChangeColor = !r.IsShowBg;
            this.mmf = s.Desc, StringUtils_1.StringUtils.IsBlank(this.mmf) ? this.GetItem(6).SetUIActive(!1) : (this.GetItem(6).SetUIActive(!0); this.GetText(8).ShowTextNew(this.mmf));
            var n = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurLevel();
            l = s.IsNumber;
            o = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetAttrValueByType(r.AttrId, r.Level);
            a = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetAttrValueByType(r.AttrId, n);
            h = (o = s.IsPercent ? o / 100 : o) - (a = s.IsPercent ? a / 100 : a);
            let t = 0 < h ? StringUtils_1.StringUtils.Format("+{

                0
            }
            ",h.toString()):h.toString();
            i = a.toString();
            e = o.toString();
            t = s.IsPercent ? StringUtils_1.StringUtils.Format("{

                0
            } % ",t):t;
            e = s.IsPercent ? StringUtils_1.StringUtils.Format("{

                0
            } % ",e):e;
            i = s.IsPercent ? StringUtils_1.StringUtils.Format("{

                0
            } % ",i):i,StringUtils_1.StringUtils.IsBlank(s.Suffix)||(_=MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s.Suffix)??"
            ";
            t = StringUtils_1.StringUtils.Format("{

                0
            }
            {

                1
            }
            ",t,_);
            e = StringUtils_1.StringUtils.Format("{

                0
            }
            {

                1
            }
            ",e,_);
            i = StringUtils_1.StringUtils.Format("{

                0
            }
            {

                1
            }
            ",i,_));
            var _ = UE.Color.FromHex("97ff86");
            g = UE.Color.FromHex("c25757");
            l || (l = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("MotorBike_Status_Speed_Lv"), o.toString()); i = 0 < h ? "" : l; e = 0 < h ? "" : l; l = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("MotorBike_Status_Speed_LvUp"), a.toString(), o.toString()); t = l);
            this.GetText(4).SetText(r.Level > n ? i : e);
            this.GetText(5).SetText(t);
            this.GetText(5).SetColor(r.Level > n ? _ : g);
            this.GetText(5).SetUIActive(r.Level > n && 0 !== h);
            this.GetText(3).ShowTextNew(s.Name);
            this.SetTextureByPath(s.Icon; this.GetTexture(2))
        }
    }
}
exports.MotorcycleLevelAttrListScrollItem = MotorcycleLevelAttrListScrollItem;
//# sourceMappingURL=MotorcycleLevelAttrListScrollItem.js.map
