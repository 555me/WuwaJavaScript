"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configHonamiStoryWeaponByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    HonamiStoryWeapon_1 = require("../Config/HonamiStoryWeapon"),
    DB = "db_honamistory.db",
    FILE = "s.穗波奇妙物语装备栏.xlsx",
    TABLE = "HonamiStoryWeapon",
    COMMAND = "select BinData from `HonamiStoryWeapon` where ActivityId=?",
    KEY_PREFIX = "HonamiStoryWeaponByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryWeaponByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryWeaponByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configHonamiStoryWeaponByActivityId.GetConfigList(";
exports.configHonamiStoryWeaponByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (i) {
                var e = KEY_PREFIX + `#${o})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const r = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", o]))
                        break;
                    var a = void 0;
                    if ([t, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            o]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = HonamiStoryWeapon_1.HonamiStoryWeapon.getRootAsHonamiStoryWeapon(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    r.push(a)
                }
                return i && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r, r.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=HonamiStoryWeaponByActivityId.js.map
