"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDamageTextAreaAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DamageTextArea_1 = require("../Config/DamageTextArea"),
    DB = "db_damage_text.db",
    FILE = "s.伤害飘字.xlsx",
    TABLE = "DamageTextArea",
    COMMAND = "select BinData from `DamageTextArea`",
    KEY_PREFIX = "DamageTextAreaAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDamageTextAreaAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configDamageTextAreaAll.GetConfigList");
exports.configDamageTextAreaAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var t;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), t =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var e = KEY_PREFIX + ")";
                const i = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (i) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), i
            }
            const i = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var n = void 0;
                if ([t, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !t)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = DamageTextArea_1.DamageTextArea.getRootAsDamageTextArea(new byte_buffer_1.ByteBuffer(
                    new Uint8Array(n.buffer)));
                i.push(n)
            }
            return o && (e = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(e, i, i.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DamageTextAreaAll.js.map
